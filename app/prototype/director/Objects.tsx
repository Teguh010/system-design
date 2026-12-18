import { Ground } from '../Art';

export const mint = '#77ffb5',
  cyan = '#71e9fc',
  amber = '#ffca67',
  white = '#e7fbff';

// Vision One, seen from the outer heel toward the toe. All panels share
// the same silhouette on the product page, in the cart and in the trailer.
export function Sneaker() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round" stroke={cyan} strokeWidth="2.6">
      <ellipse cy="37" rx="89" ry="7" fill="#117588" stroke="none" opacity=".28" />
      <path d="M-89 7L-86 -29L-93 -40L-86 -44L-74 -31L-40 -25L-25 -47L-12 -44L9 -24L40 -9Q84 -9 93 12L90 24Q71 38 30 36L-81 27Q-97 23 -89 7Z" fill="#0c3446" />
      <path d="M-85 -29Q-72 -44 -42 -34L-26 -46L-34 -23Q-58 -8 -85 -29Z" fill="#031621" />
      <path d="M-88 -20L-60 -9L-39 14L-90 9Z" fill="#1b6071" />
      <path d="M-34 -24L-17 -42L12 -22L41 -10L24 9L-9 -3Z" fill="#126176" />
      <path d="M-14 -34L-30 -24M-4 -27L-20 -17M7 -21L-10 -10M19 -16L3 -5" stroke={white} strokeWidth="4" />
      <path d="M23 12Q46 -13 73 -1L88 9Q66 20 23 12Z" fill="#1c596b" />
      <path d="M-53 -8L-36 10L-1 -5L-34 2Z" fill={mint} stroke={mint} />
      <path d="M-91 4Q-65 12 -41 10L-15 6L29 16Q76 21 93 8L92 22Q76 36 26 34L-80 26Q-95 25 -91 4Z" fill="#97f3fb" />
      <path d="M-89 20L-49 23L-33 18L23 28Q70 33 92 19L88 28Q68 41 24 39L-84 30Z" fill="#0a3442" />
      <path d="M-79 16L-55 18M-10 16L20 22" stroke="#15546b" strokeWidth="5" />
      <path d="M-77 16L-59 18M32 33H56" stroke={mint} strokeWidth="3" />
      <path d="M-69 26L-65 30M-47 27L-43 32M-24 26L-17 34M-1 30L4 36M18 33L22 38M75 29L77 33" strokeWidth="2" />
      <path d="M-87 -28L-73 -22M38 6L47 0M50 7L59 1" stroke={amber} strokeWidth="3" />
    </g>
  );
}

// Reserve the top of the screen for TeguhStore. Page content starts at y=-125.
export function PhoneFrame({ focus, children }: { focus: boolean; children?: React.ReactNode }) {
  const ink = focus ? cyan : '#458092';
  return (
    <g>
      <g transform="translate(0 202)">
        <Ground radius={128} active={focus} />
      </g>
      <rect x="-140" y="-195" width="280" height="390" rx="29" stroke={ink} strokeWidth="2" fill="#061b23" />
      <rect x="-132" y="-188" width="264" height="376" rx="23" fill="#06131b" stroke={ink} />
      <path d="M-32 178H32M-144 -90V-48M144 -82V-12" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M-130 -135V-165Q-130 -186 -109 -186H109Q130 -186 130 -165V-135Z" fill="#0b3441" />
      <g transform="translate(-95 -160)" fill="none" stroke={cyan} strokeWidth="2.8" strokeLinecap="round">
        <path d="M-13 -8H13L16 15H-16ZM-6 -4V-11a6 6 0 0 1 12 0v7" />
      </g>
      <text x="22" y="-151" fill={cyan} fontSize="28" fontWeight="750">TeguhStore</text>
      <path d="M-131 -135H131" stroke={ink} strokeWidth="3" />
      {children}
    </g>
  );
}

type Display = 'list' | 'button' | 'katalog' | 'waiting' | 'raw' | 'reload' | 'pick';
export function Phone({
  display,
  price,
  owner,
  numbered,
  highlight,
  focus,
}: {
  display: Display;
  price: string;
  owner: boolean;
  numbered: boolean;
  highlight: boolean;
  focus: boolean;
}) {
  const katalog = display === 'katalog' || display === 'reload';
  const ink = focus ? cyan : '#458092';
  return (
    <PhoneFrame focus={focus}>
      <rect
        x="-116"
        y="-125"
        width="232"
        height="28"
        rx="11"
        fill="#0b2b36"
        stroke={highlight ? amber : ink}
        strokeOpacity={highlight ? 1 : 0.35}
      />
      <text y="-105" fill={highlight ? amber : cyan} fontSize="18">
        {owner ? 'Panel pengelola' : 'teguhstore.id'}
      </text>
      <text y="-70" fontSize="22" fill={white}>
        {display === 'pick' ? 'Pilih kategori' : 'Sneakers'}
      </text>
      {display === 'list' ? (
        <>
          {['Vision One', 'Vision Lite', 'Vision Pro'].map((item, i) => (
            <g key={item} transform={'translate(0 ' + (i * 74 - 59) + ')'}>
              <rect
                x="-115"
                width="230"
                height="66"
                rx="9"
                fill={i ? '#061922' : '#0d2c35'}
                stroke={i ? '#264452' : amber}
              />
              <text y="25" fill={white} fontSize="19">
                {item}
              </text>
              <text y="51" fill={i ? cyan : amber} fontSize="20">
                {[price, 'Rp399.000', 'Rp749.000'][i]}
              </text>
            </g>
          ))}
        </>
      ) : display === 'pick' ? (
        <>
          <rect x="-116" y="-54" width="232" height="83" rx="10" stroke={amber} fill="#312b1c" />
          <text y="-5" fill={amber} fontSize="21">
            Sneakers
          </text>
          <text y="64" fontSize="20" fill="#77a1ab">
            Sepatu lari
          </text>
        </>
      ) : display === 'waiting' ? (
        <>
          <text y="-21" fill={amber} fontSize="24">
            Kategori 17
          </text>
          <text y="54" fill={white} fontSize="22">
            Menunggu…
          </text>
        </>
      ) : display === 'raw' ? (
        <>
          <text y="-31" fontSize="23">
            Vision One
          </text>
          <text y="0" fill={amber} fontSize="28">
            {price}
          </text>
          <rect x="-108" y="35" width="216" height="94" stroke={ink} strokeDasharray="7 6" fill="none" rx="10" />
        </>
      ) : (
        <>
          <g transform="translate(0 -21) scale(.76)">
            <Sneaker />
          </g>
          {katalog && (
            <>
              <text y="37" fontSize="23">
                Vision One
              </text>
              <text y="83" fill={price === 'Rp250.000' ? mint : amber} fontSize="35" fontWeight="700">
                {price}
              </text>
            </>
          )}
          {!katalog && numbered && (
            <text y="64" fill={amber} fontSize="26">
              Kategori 17
            </text>
          )}
          <rect x="-114" y="104" width="228" height="48" rx="11" fill="#10343e" stroke={ink} />
          <text y="136" fontSize={display === 'reload' ? 18 : 21} fill={owner ? mint : cyan}>
            {owner ? '✓ Tersimpan' : display === 'reload' ? 'Muat ulang katalog' : katalog ? '+ Tambah' : 'Lihat katalog'}
          </text>
        </>
      )}
    </PhoneFrame>
  );
}

export function Database({ open, price }: { open: boolean; price: string }) {
  return (
    <g className="bp-drawing">
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(0 ${i * 54 - 124})`}>
          <path d="M-104 0V40 A104 27 0 0 0 104 40V0Z" fill="#0a2733" />
          <ellipse rx="104" ry="27" fill="#0b3644" />
          <path d="M-72 31v5m10 -3v6m10 -4v6" />
        </g>
      ))}
      {open && (
        <g strokeWidth="1.5">
          <rect x="-141" y="-105" width="282" height="151" rx="15" fill="#051922" />
          <g stroke="none" fontSize="22">
            <text y="-69" fill={amber}>
              17 · Sneakers
            </text>
            <text y="-30" fill={white}>
              Vision One
            </text>
            <text y="9" fill={price === 'Rp250.000' ? mint : amber} fontWeight="700" fontSize="29">
              {price}
            </text>
            <text y="83" fill="#719ca8" fontSize="19">
              18 · Sepatu lari
            </text>
          </g>
        </g>
      )}
    </g>
  );
}
