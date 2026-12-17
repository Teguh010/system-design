import '../../src/style.css';
import './prototype.css';

export const metadata = { title: 'Simpan satu pesanan · Scale Lab', robots: { index: false } };

export default function PrototypeLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-theme="holo">
      <body>{children}</body>
    </html>
  );
}
