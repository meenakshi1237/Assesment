export default function Input({ label, id, className = '', autoFocusFix = false, onFocus, ...props }) {
  const handleFocus = (event) => {
    if (autoFocusFix) {
      event.target.removeAttribute('readonly');
    }
    onFocus?.(event);
  };

  const handleMouseDown = (event) => {
    if (autoFocusFix && event.target.readOnly) {
      event.preventDefault();
      event.target.readOnly = false;
      event.target.focus();
    }
  };

  return (
    <div className="relative flex w-full flex-col gap-1.5 text-left">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}
      <input
        id={id}
        readOnly={autoFocusFix || undefined}
        onFocus={handleFocus}
        onMouseDown={handleMouseDown}
        className={`relative z-10 w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-brand focus:ring-4 focus:ring-brand/10 ${className}`}
        {...props}
      />
    </div>
  );
}
