const ChartGearIcon = () => (
  <svg 
    width="64" 
    height="64" 
    viewBox="0 0 64 64" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Bar chart */}
    <rect x="8" y="36" width="8" height="20" stroke="#4D4D4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="20" y="28" width="8" height="28" stroke="#4D4D4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="32" y="20" width="8" height="36" stroke="#4D4D4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="44" y="32" width="8" height="24" stroke="#4D4D4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    
    {/* Small gear overlay */}
    <g transform="translate(42, 8)">
      <circle cx="8" cy="8" r="6" stroke="#007BFF" strokeWidth="2" fill="none" />
      <circle cx="8" cy="8" r="2" fill="#007BFF" />
      {/* Gear teeth */}
      <line x1="8" y1="2" x2="8" y2="4" stroke="#007BFF" strokeWidth="2" strokeLinecap="round" />
      <line x1="8" y1="12" x2="8" y2="14" stroke="#007BFF" strokeWidth="2" strokeLinecap="round" />
      <line x1="14" y1="8" x2="12" y2="8" stroke="#007BFF" strokeWidth="2" strokeLinecap="round" />
      <line x1="4" y1="8" x2="2" y2="8" stroke="#007BFF" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);

export default ChartGearIcon;