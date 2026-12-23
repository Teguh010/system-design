"""Set up the local Mac OBS profile for Director. Run only with OBS closed."""
from configparser import RawConfigParser
from pathlib import Path
import json
import os
import re
import subprocess
import sys
from tempfile import NamedTemporaryFile


def check_closed():
    if sys.platform != 'darwin':
        sys.exit('Setup ini khusus OBS Studio di macOS.')
    if subprocess.run(['pgrep', '-x', 'OBS'], stdout=subprocess.DEVNULL).returncode != 1:
        sys.exit('Tutup OBS lewat ⌘Q dulu, lalu ulangi npm run obs:setup.')


def update(path, original, content):
    if path.read_text() != original:
        sys.exit('Pengaturan berubah. Tutup OBS lalu jalankan ulang.')
    with NamedTemporaryFile('w', dir=path.parent, delete=False) as temp:
        temp.write(content)
    os.replace(temp.name, path)


def setup(root):
    config = RawConfigParser(strict=False)
    config.read(root / 'user.ini')
    name = config.get('Basic', 'ProfileDir')
    if Path(name).name != name or name in ('', '..'):
        sys.exit('Profil OBS tidak valid.')
    profile = root / 'basic/profiles' / name / 'basic.ini'
    websocket = root / 'plugin_config/obs-websocket/config.json'
    original = profile.read_text()
    settings = RawConfigParser(strict=False)
    settings.read_string(original)
    if settings.get('Output', 'Mode') != 'Advanced' or settings.get('AdvOut', 'RecType') != 'Standard':
        sys.exit('Pilih Output Mode Advanced dan Recording Type Standard di OBS dulu.')
    ws_text = websocket.read_text()
    ws = json.loads(ws_text)
    if ws.get('auth_required') is not True or not ws.get('server_password'):
        sys.exit('Aktifkan autentikasi dan pasang password di OBS WebSocket dulu.')
    changed = {}
    if settings.get('AdvOut', 'RecEncoder') == 'none':
        encoder = 'com.apple.videotoolbox.videoencoder.ave.avc'
        logs = root / 'logs'
        if not any(encoder in log.read_text(errors='ignore') for log in sorted(logs.glob('*.txt'))[-3:]):
            sys.exit('Apple VT H264 Hardware Encoder tidak ditemukan pada log OBS.')
        updated, count = re.subn(r'(?m)(^\[AdvOut\]\n(?:^[^\[\n][^\n]*\n|\n)*?^RecEncoder=)none$',
                                 r'\g<1>' + encoder, original)
        if count != 1:
            sys.exit('Tidak bisa mengubah encoder dengan aman.')
        changed[profile] = original, updated
    if not ws.get('server_enabled'):
        ws['server_enabled'] = True
        changed[websocket] = ws_text, json.dumps(ws)
    if changed:
        check_closed()
        for path, (old, new) in changed.items():
            backup = path.with_name(path.name + '.before-director')
            if not backup.exists():
                with open(backup, 'x', opener=lambda p, flags: os.open(p, flags, 0o600)) as file:
                    file.write(old)
            update(path, old, new)
            print('Diperbarui:', path.name, '· cadangan:', backup.name)
    print('Buka OBS dan hubungkan Recording Mode. Port WebSocket', ws['server_port'])


if __name__ == '__main__':
    check_closed()
    setup(Path.home() / 'Library/Application Support/obs-studio')
