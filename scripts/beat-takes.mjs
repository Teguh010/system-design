import { randomUUID } from 'node:crypto';
import { execFile } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { mkdir, readFile, rename, lstat, unlink, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { promisify } from 'node:util';
import ffmpeg from '@ffmpeg-installer/ffmpeg';

const run = promisify(execFile);
const root = resolve('recordings');
const source = resolve(process.env.OBS_RECORD_DIR || join(homedir(), 'Movies'));
const active = new Set();
const beatNumber = /^(?!00)\d{2}\.[1-9]\d?$/;

function check(ok, message = 'Permintaan rekaman tidak valid.') {
  if (!ok) throw new Error(message);
}

function filesForExport(library, beats, review) {
  check(Array.isArray(beats) && beats.length);
  let scene = 0, part = 0;
  return beats.map(beat => {
    check(typeof beat === 'string' && beatNumber.test(beat));
    const [number, position] = beat.split('.').map(Number);
    check((number === scene && position === part + 1) || (number === scene + 1 && position === 1));
    scene = number;
    part = position;
    const approved = library.approved[beat];
    const take = review && !approved
      ? library.takes.findLast(t => t.beat === beat)
      : library.takes.find(t => t.beat === beat && t.id === approved);
    check(take, review ? 'Rekaman Beat ' + beat + ' belum tersedia.' : 'Setujui rekaman Beat ' + beat + ' dulu.');
    return take.file;
  });
}

export const approvedFiles = (library, beats) => filesForExport(library, beats, false);
export const reviewFiles = (library, beats) => filesForExport(library, beats, true);

async function readLibrary(dir) {
  try {
    return JSON.parse(await readFile(join(dir, 'takes.json'), 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return { takes: [], approved: {}, exported: null };
  }
}

// Remux the original H.264/AAC streams. Keep OBS originals and previous exports intact.
async function mp4(dir, input, name) {
  const tmp = join(dir, randomUUID() + '.tmp.mp4');
  try {
    await run(ffmpeg.path, ['-nostdin', '-loglevel', 'error', '-xerror', '-n', ...input,
      '-map', '0:v:0', '-map', '0:a?', '-c', 'copy', '-movflags', '+faststart', tmp]);
    await rename(tmp, join(dir, name));
  } catch (error) {
    await unlink(tmp).catch(() => {});
    console.error('Director FFmpeg:', error.stderr || error.message);
    throw new Error('MP4 gagal diproses. Cek ruang kosong dan gunakan profil OBS H.264 + AAC yang sama di semua beat.');
  }
}

async function addTake(dir, library, { beat, file, ticket }) {
  const existing = library.takes.find(t => t.id === ticket);
  if (existing && existing.beat === beat) return;
  const session = library.session;
  check(session && session.ticket === ticket && session.beat === beat, 'Sesi take berubah. Rekaman asli tetap di OBS.');
  check(typeof file === 'string' && file === basename(file) && /\.(mov|mkv|mp4|m4v)$/i.test(file));
  const input = join(source, file);
  const stat = await lstat(input).catch(() => null);
  check(stat?.isFile() && stat.size && stat.birthtimeMs >= session.start - 2000,
    'Rekaman baru tidak ditemukan di ' + source + '. Sesuaikan OBS_RECORD_DIR dengan Recording Path di OBS.');
  const number = library.takes.filter(t => t.beat === beat).length + 1;
  const name = 'beat-' + beat.replace('.', '-') + '-take-' + number + '-' + ticket + '.mp4';
  // Hybrid MOV finishes writing its index just after OBS acknowledges StopRecord.
  await delay(300);
  await mp4(dir, ['-i', input], name);
  library.takes.push({ id: ticket, beat, number, file: name, original: file });
  delete library.session;
}

async function assemble(dir, library, beats, review) {
  const files = review ? reviewFiles(library, beats) : approvedFiles(library, beats);
  const id = randomUUID();
  const list = join(dir, id + '.txt');
  const through = beats.at(-1);
  const name = (review ? 'review-' + through.replace('.', '-') + '-' : 'episode-') + id + '.mp4';
  try {
    // Only server-generated relative filenames can enter the concat playlist.
    check(files.every(f => /^beat-\d{2}-\d+-take-\d+-[a-f0-9-]+\.mp4$/.test(f)));
    await writeFile(list, files.map(file => 'file ' + file + '\n').join(''), { flag: 'wx' });
    await mp4(dir, ['-f', 'concat', '-safe', '1', '-i', list], name);
    if (review) library.review = { file: name, through };
    else library.exported = name;
  } finally {
    await unlink(list).catch(() => {});
  }
}

export async function updateLibrary(dir, request) {
  const { action, beat } = request;
  if (action === 'list') return readLibrary(dir);
  check(!active.has(dir), 'Ada proses lain. Muat ulang daftar take.');
  active.add(dir);
  try {
    const library = await readLibrary(dir);
    await mkdir(dir, { recursive: true });
    const exporting = action === 'export' || action === 'review';
    if (!exporting) check(typeof beat === 'string' && beatNumber.test(beat));
    if (action === 'arm') {
      library.session = { beat, ticket: randomUUID(), start: Date.now() };
    } else if (action === 'save') {
      await addTake(dir, library, request);
    } else if (action === 'approve') {
      check(library.takes.some(t => t.beat === beat && t.id === request.id));
      if (library.approved[beat] !== request.id) library.exported = null;
      library.approved[beat] = request.id;
    } else if (exporting) {
      await assemble(dir, library, request.beats, action === 'review');
    } else {
      throw new Error('Perintah rekaman tidak dikenal.');
    }
    const tmp = join(dir, randomUUID() + '.json');
    await writeFile(tmp, JSON.stringify(library, null, 2));
    await rename(tmp, join(dir, 'takes.json'));
    return library;
  } finally {
    active.delete(dir);
  }
}

async function preview(req, res, dir, name) {
  const library = await readLibrary(dir);
  check(library.exported === name || library.review?.file === name || library.takes.some(t => t.file === name));
  const path = join(dir, name);
  const stat = await lstat(path);
  check(stat.isFile());
  const range = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/);
  const start = range ? Number(range[1]) : 0;
  const end = Math.min(Number(range?.[2] || stat.size - 1), stat.size - 1);
  if (start > end) return res.writeHead(416, { 'Content-Range': 'bytes */' + stat.size }).end();
  if (range) res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + stat.size);
  res.writeHead(range ? 206 : 200, {
    'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1,
  });
  const stream = createReadStream(path, { start, end });
  res.on('close', () => stream.destroy());
  stream.on('error', () => res.destroy());
  stream.pipe(res);
}

export async function beatRequest(req, res) {
  try {
    const match = req.url.match(/^\/takes\/((?:sd-)?\d{2}-(?:full|short)-(?:wide|tall)-beats)(?:\/([a-z0-9-]+\.mp4))?$/);
    check(match && req.headers.host === '127.0.0.1:3218');
    const dir = join(root, match[1]);
    if (req.method === 'GET' && match[2]) return await preview(req, res, dir, match[2]);
    check(req.method === 'POST' && !match[2]);
    let body = '';
    req.setEncoding('utf8');
    for await (const chunk of req) {
      body += chunk;
      check(body.length <= 4096);
    }
    const result = await updateLibrary(dir, JSON.parse(body));
    res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(result));
  } catch (error) {
    res.writeHead(400, { 'Content-Type': 'application/json' }).end(JSON.stringify({
      error: error.code ? 'File rekaman tidak bisa diakses. Cek folder recordings dan izin akses.' : error.message,
    }));
  }
}
