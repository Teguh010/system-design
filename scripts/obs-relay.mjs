// Local timeline relay. OBS and the presenter run in separate browser processes.
import { createServer } from 'node:http';

const rooms = new Map();
createServer(async (req, res) => {
  const origin = req.headers.origin;
  const key = req.url?.match(/^\/([0-9a-f-]{36})$/i)?.[1];
  if (!key || !origin || !/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
    res.writeHead(403).end();
    return;
  }
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Cache-Control', 'no-store');
  const room = rooms.get(key) ?? { clients: new Set(), last: '', updated: Date.now() };
  rooms.set(key, room);
  if (req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    room.clients.add(res);
    res.write('retry: 1000\n\n' + room.last);
    res.on('close', () => room.clients.delete(res));
    return;
  }
  if (req.method !== 'POST') return res.writeHead(405).end();
  try {
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 2048) return res.writeHead(413).end();
    }
    const payload = JSON.parse(body);
    room.last = 'data: ' + JSON.stringify(payload) + '\n\n';
    room.updated = Date.now();
    for (const client of room.clients) client.write(room.last);
    res.writeHead(204).end();
  } catch {
    res.writeHead(400).end();
  }
}).listen(3217, '127.0.0.1', () => console.log('Relay OBS siap. Klik Salin URL OBS di Director.'));

setInterval(() => {
  for (const [key, room] of rooms) {
    for (const client of room.clients) client.write(': ping\n\n');
    if (!room.clients.size && Date.now() - room.updated > 3600000) rooms.delete(key);
  }
}, 15000).unref();
