// src/components/ui/Button.jsx
export default function Button({ children, onClick, disabled, variant = 'primary' }) {
  const baseStyles =
    'px-4 py-2 rounded-lg font-semibold transition-colors duration-200 text-black';

  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400',
    secondary: 'bg-gray-300 text-gray-800 hover:bg-gray-400 disabled:bg-gray-200'
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </button>
  );
}
