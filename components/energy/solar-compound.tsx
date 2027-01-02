/** Side view of a compound with solar over the car park, on the roof and in the yard. Numbers match the cards below it. */
const Mark = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <g>
    <circle cx={x} cy={y} r="19" fill="#B3230C" />
    <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="700" fill="#fff">{n}</text>
  </g>
);

const Panels = ({ x, y, angle, width, count }: { x: number; y: number; angle: number; width: number; count: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <rect width={width} height="12" fill="#0F5796" stroke="#0D3352" strokeWidth="2" />
    {Array.from({ length: count - 1 }, (_, i) => (
      <path key={i} d={`M${((i + 1) * width) / count} 0V12`} stroke="#A9CBEB" strokeWidth="2" />
    ))}
  </g>
);

export default function SolarCompound() {
  return (
    <svg viewBox="0 0 760 440" role="img" aria-label="Drawing of a compound with solar panels over a steel carport, in the yard and on the house roof" className="h-auto w-full">
      <rect width="760" height="440" fill="#E4EDF6" />
      <circle cx="96" cy="74" r="32" fill="#F2B544" />
      <rect y="372" width="760" height="68" fill="#C9D6C3" />
      <rect y="372" width="270" height="68" fill="#D5DBE1" />

      {/* carport: footings, steel posts, sloping beam and panels */}
      <rect x="42" y="372" width="34" height="20" fill="#8C9AA8" />
      <rect x="208" y="372" width="34" height="20" fill="#8C9AA8" />
      <path d="M59 372V246M225 372V216" stroke="#0D3352" strokeWidth="9" />
      <path d="M59 284L92 244M225 256L190 226" stroke="#0D3352" strokeWidth="5" />
      <path d="M26 256L258 214" stroke="#0D3352" strokeWidth="9" />
      <Panels x={24} y={239} angle={-10.3} width={234} count={5} />
      {/* car */}
      <path d="M84 352v-22q0-8 9-10l20-4 22-24q5-5 12-5h26q7 0 11 6l14 24 6 3q5 3 5 9v23z" fill="#B3230C" />
      <path d="M124 314l16-18q3-3 7-3h8v21zM162 293h10q4 0 6 4l9 17h-25z" fill="#E4EDF6" />
      <circle cx="112" cy="354" r="17" fill="#0D3352" /><circle cx="112" cy="354" r="7" fill="#fff" />
      <circle cx="184" cy="354" r="17" fill="#0D3352" /><circle cx="184" cy="354" r="7" fill="#fff" />

      {/* house */}
      <rect x="318" y="226" width="200" height="146" fill="#fff" stroke="#0D3352" strokeWidth="6" />
      <path d="M284 232L418 142L552 232Z" fill="#F3F7FB" stroke="#0D3352" strokeWidth="9" strokeLinejoin="round" />
      <Panels x={434} y={133} angle={33.9} width={120} count={3} />
      <rect x="394" y="290" width="46" height="82" fill="#0F5796" />
      <rect x="338" y="276" width="38" height="40" fill="#A9CBEB" stroke="#0D3352" strokeWidth="3" />
      <rect x="460" y="276" width="38" height="40" fill="#A9CBEB" stroke="#0D3352" strokeWidth="3" />

      {/* yard array: footings, frame and tilted panels */}
      <rect x="600" y="372" width="28" height="16" fill="#8C9AA8" />
      <rect x="698" y="372" width="28" height="16" fill="#8C9AA8" />
      <path d="M614 372V344M712 372V294M614 364L712 318" stroke="#0D3352" strokeWidth="6" fill="none" />
      <Panels x={586} y={344} angle={-27} width={162} count={4} />

      <Mark x={142} y={184} n={1} />
      <Mark x={650} y={268} n={2} />
      <Mark x={520} y={150} n={3} />
    </svg>
  );
}
