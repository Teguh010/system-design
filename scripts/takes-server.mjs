// File access is separate from the timeline stream used by the OBS Browser Source.
import { createServer } from 'node:http';
import { beatRequest } from './beat-takes.mjs';

const server = createServer((req, res) => {
  const origin = req.headers.origin;
  if (!origin || !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
    return res.writeHead(403).end();
  }
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Cache-Control', 'no-store');
  return beatRequest(req, res);
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE') console.log('Port 3218 sudah dipakai. Director akan memakai layanan take yang aktif.');
  else console.error('Layanan rekaman tidak bisa dijalankan:', error.message);
});
server.listen(3218, '127.0.0.1', () => console.log('Rekaman per beat siap di port 3218.'));
