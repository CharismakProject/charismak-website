/** Cut-through drawing of an energy-efficient house. Numbers match the list beside it. */
const Mark = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <g>
    <circle cx={x} cy={y} r="17" fill="#B3230C" />
    <text x={x} y={y + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">{n}</text>
  </g>
);

export default function EfficientHouse() {
  return (
    <svg viewBox="0 0 640 460" role="img" aria-label="Cut-through drawing of a house with solar panels, an insulated ceiling, wide roof overhangs, cross-ventilation, efficient cooling and lights, and a ventilated battery room" className="h-auto w-full">
      <rect width="640" height="460" fill="#E4EDF6" />
      <circle cx="560" cy="70" r="32" fill="#F2B544" />
      <rect y="400" width="640" height="60" fill="#C9D6C3" />
      {/* walls and rooms */}
      <rect x="130" y="220" width="380" height="180" fill="#fff" stroke="#0D3352" strokeWidth="8" />
      <path d="M390 220V400" stroke="#0D3352" strokeWidth="6" />
      {/* roof with wide overhangs */}
      <path d="M70 226L320 92L570 226" fill="#F3F7FB" stroke="#0D3352" strokeWidth="12" strokeLinejoin="round" />
      {/* ceiling insulation */}
      <rect x="134" y="200" width="372" height="18" fill="#E8B9A9" />
      <path d="M140 216l12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14 12-14 12 14" fill="none" stroke="#B3230C" strokeWidth="2" />
      {/* solar panels, held clear of the roof sheet */}
      <g transform="translate(345 84) rotate(28.2)">
        <rect x="0" y="0" width="200" height="13" fill="#0F5796" stroke="#0D3352" strokeWidth="2" />
        <path d="M50 0V13M100 0V13M150 0V13M20 13V25M180 13V25" stroke="#0D3352" strokeWidth="3" />
      </g>
      {/* openings on both sides and the breeze between them */}
      <rect x="125" y="270" width="10" height="70" fill="#A9CBEB" />
      <rect x="385" y="262" width="10" height="46" fill="#A9CBEB" />
      <path d="M78 305C150 275 220 335 290 300S350 285 372 288" fill="none" stroke="#1F6FB2" strokeWidth="4" strokeDasharray="10 8" />
      <path d="M364 278l14 10-15 9" fill="none" stroke="#1F6FB2" strokeWidth="4" />
      {/* light and air conditioner */}
      <path d="M210 224V244" stroke="#0D3352" strokeWidth="3" />
      <path d="M196 256a14 14 0 0 1 28 0z" fill="#F2B544" stroke="#0D3352" strokeWidth="2" />
      <rect x="292" y="236" width="76" height="24" rx="4" fill="#F3F7FB" stroke="#0D3352" strokeWidth="3" />
      <path d="M302 252H358" stroke="#0D3352" strokeWidth="2" />
      {/* inverter and battery */}
      <rect x="420" y="268" width="54" height="42" rx="4" fill="#F3F7FB" stroke="#0D3352" strokeWidth="3" />
      <path d="M450 274l-10 15h12l-8 14" fill="none" stroke="#B3230C" strokeWidth="3" />
      <rect x="414" y="338" width="66" height="54" rx="4" fill="#0F5796" stroke="#0D3352" strokeWidth="3" />
      <path d="M426 354H468M426 366H468M426 378H468" stroke="#fff" strokeWidth="3" />
      <path d="M447 310V338M500 190V289H474" fill="none" stroke="#B3230C" strokeWidth="3" />
      <Mark x={478} y={112} n={1} />
      <Mark x={320} y={178} n={2} />
      <Mark x={62} y={196} n={3} />
      <Mark x={70} y={342} n={4} />
      <Mark x={258} y={262} n={5} />
      <Mark x={534} y={352} n={6} />
    </svg>
  );
}
