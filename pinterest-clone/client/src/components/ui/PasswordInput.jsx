import { useState } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

export default function PasswordInput({
  label = 'Password',
  id = 'password',
  className = '',
  autoComplete = 'current-password',
  autoFocusFix = false,
  onFocus,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);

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
      <div className="relative">
        <input
          id={id}
          type={showPassword ? 'text' : 'password'}
          autoComplete={autoComplete}
          readOnly={autoFocusFix || undefined}
          onFocus={handleFocus}
          onMouseDown={handleMouseDown}
          className={`relative z-10 w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-4 pr-11 text-sm outline-none transition-all duration-200 placeholder:text-gray-400 focus:border-brand focus:ring-4 focus:ring-brand/10 ${className}`}
          {...props}
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-md p-1 text-gray-500 transition hover:text-gray-800"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
        </button>
      </div>
    </div>
  );
}
