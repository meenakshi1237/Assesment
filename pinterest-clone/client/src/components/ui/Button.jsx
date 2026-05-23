const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark active:scale-95',
  secondary: 'bg-gray-900 text-white hover:bg-gray-800 active:scale-95',
  outline: 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 active:scale-95',
  ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 active:scale-95',
  save: 'bg-brand text-white hover:bg-brand-dark shadow-md active:scale-95',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-2.5 text-base',
};

export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
