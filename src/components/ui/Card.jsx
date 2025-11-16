export default function Card({ children, className = '' }) {
  return (
    <div className={`dark-mode-card rounded-xl shadow-sm p-6 transition-colors ${className}`}>
      {children}
    </div>
  );
}