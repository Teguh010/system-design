import { Ground } from '../Art';

export const mint = '#77ffb5',
  cyan = '#71e9fc',
  amber = '#ffca67',
  white = '#e7fbff';

export function Rice() {
  return (
    <g stroke={amber} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="#312b1c">
      <path d="M-57 0Q-56 -24 -37 -22Q-30 -38 -10 -32Q9 -45 22 -31Q45 -33 46 -18Q59 -14 58 0Z" />
      <path d="M-67 0H67Q57 44 0 44T-67 0M-23 45H23" stroke={cyan} fill="#0a3340" />
      <path d="M-55 13H55" stroke={cyan} />
      <ellipse cy="-23" rx="27" ry="12" fill="#fff6d2" transform="rotate(-10)" />
      <ellipse cy="-23" rx="11" ry="7" fill={amber} />
      <path d="M-29 -48q-8 -6 0 -14M0 -54q-8 -6 0 -14M29 -48q-8 -6 0 -14" fill="none" />
    </g>
  );
}

// Reserve the top of the screen for JajanYuk. Page content starts at y=-125.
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
      <g transform="translate(-85 -160)" fill="none" stroke={cyan} strokeWidth="2.8" strokeLinecap="round">
        <path d="M-17 -1H17Q14 12 0 12T-17 -1ZM-7 15H7M-7 -6q-4 -4 0 -8M1 -6q-4 -4 0 -10M9 -6q-4 -4 0 -8" />
      </g>
      <text x="21" y="-151" fill={cyan} fontSize="31" fontWeight="750">JajanYuk</text>
      <path d="M-131 -135H131" stroke={ink} strokeWidth="3" />
      {children}
    </g>
  );
}

type Display = 'list' | 'button' | 'menu' | 'waiting' | 'raw' | 'reload' | 'pick';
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
  const menu = display === 'menu' || display === 'reload';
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
        {owner ? 'Panel pengelola' : 'jajanyuk.id'}
      </text>
      <text y="-70" fontSize="22" fill={white}>
        {display === 'pick' ? 'Pilih warung' : 'Warung Bu Siti'}
      </text>
      {display === 'list' ? (
        <>
          {['Nasi goreng', 'Mi ayam', 'Es teh'].map((item, i) => (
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
                {[price, 'Rp18.000', 'Rp5.000'][i]}
              </text>
            </g>
          ))}
        </>
      ) : display === 'pick' ? (
        <>
          <rect x="-116" y="-54" width="232" height="83" rx="10" stroke={amber} fill="#312b1c" />
          <text y="-5" fill={amber} fontSize="21">
            Warung Bu Siti
          </text>
          <text y="64" fontSize="20" fill="#77a1ab">
            Warung Pak Ali
          </text>
        </>
      ) : display === 'waiting' ? (
        <>
          <text y="-21" fill={amber} fontSize="24">
            Warung 17
          </text>
          <text y="54" fill={white} fontSize="22">
            Menunggu…
          </text>
        </>
      ) : display === 'raw' ? (
        <>
          <text y="-31" fontSize="23">
            Nasi goreng
          </text>
          <text y="0" fill={amber} fontSize="28">
            {price}
          </text>
          <rect x="-108" y="35" width="216" height="94" stroke={ink} strokeDasharray="7 6" fill="none" rx="10" />
        </>
      ) : (
        <>
          <g transform="translate(0 -21) scale(.72)">
            <Rice />
          </g>
          {menu && (
            <>
              <text y="37" fontSize="23">
                Nasi goreng
              </text>
              <text y="83" fill={price === 'Rp20.000' ? mint : amber} fontSize="39" fontWeight="700">
                {price}
              </text>
            </>
          )}
          {!menu && numbered && (
            <text y="64" fill={amber} fontSize="26">
              Warung 17
            </text>
          )}
          <rect x="-114" y="104" width="228" height="48" rx="11" fill="#10343e" stroke={ink} />
          <text y="136" fontSize="21" fill={owner ? mint : cyan}>
            {owner ? '✓ Tersimpan' : display === 'reload' ? 'Muat ulang menu' : menu ? '+ Tambah' : 'Lihat menu'}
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
              17 · Warung Bu Siti
            </text>
            <text y="-30" fill={white}>
              Nasi goreng
            </text>
            <text y="9" fill={price === 'Rp20.000' ? mint : amber} fontWeight="700" fontSize="29">
              {price}
            </text>
            <text y="83" fill="#719ca8" fontSize="19">
              18 · Warung Pak Ali
            </text>
          </g>
        </g>
      )}
    </g>
  );
}
