const BrainNetworkIcon = () => (
  <svg 
    width="64" 
    height="64" 
    viewBox="0 0 64 64" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Brain outline */}
    <path 
      d="M20 16C20 12 24 8 32 8C40 8 44 12 44 16C48 16 52 20 52 24C52 28 48 32 44 32C44 36 40 40 32 40C24 40 20 36 20 32C16 32 12 28 12 24C12 20 16 16 20 16Z" 
      stroke="#4D4D4D" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    
    {/* Network nodes */}
    <circle cx="24" cy="24" r="3" fill="#007BFF" />
    <circle cx="40" cy="24" r="3" fill="#4D4D4D" />
    <circle cx="32" cy="32" r="3" fill="#4D4D4D" />
    <circle cx="28" cy="48" r="3" fill="#4D4D4D" />
    
    {/* Connection lines */}
    <line x1="24" y1="24" x2="40" y2="24" stroke="#4D4D4D" strokeWidth="2" strokeLinecap="round" />
    <line x1="32" y1="32" x2="40" y2="24" stroke="#4D4D4D" strokeWidth="2" strokeLinecap="round" />
    <line x1="32" y1="32" x2="24" y2="24" stroke="#4D4D4D" strokeWidth="2" strokeLinecap="round" />
    <line x1="32" y1="32" x2="28" y2="48" stroke="#4D4D4D" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default BrainNetworkIcon;