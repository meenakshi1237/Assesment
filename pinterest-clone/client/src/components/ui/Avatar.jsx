const sizes = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-24 w-24',
  xl: 'h-28 w-28',
};

export default function Avatar({ src, alt, size = 'md', className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      className={`rounded-full object-cover ring-2 ring-white ${sizes[size]} ${className}`}
    />
  );
}
