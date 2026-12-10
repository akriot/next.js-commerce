const Logo = ({ className = '', ...props }) => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    {...props}
  >
    <rect width="100%" height="100%" rx="16" fill="var(--secondary)" />
    <path d="M10 10H22V22H10V10Z" fill="var(--primary)" fillOpacity="0.18" />
    <path
      d="M12 10V8.5C12 6.567 13.567 5 15.5 5H16.5C18.433 5 20 6.567 20 8.5V10"
      stroke="var(--primary)"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M10 10H22V22H10V10Z"
      stroke="var(--primary)"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="13.5" cy="14" r="1" fill="var(--primary)" />
    <circle cx="18.5" cy="14" r="1" fill="var(--primary)" />
  </svg>
)

export default Logo
