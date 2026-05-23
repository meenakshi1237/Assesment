import { Link } from 'react-router-dom';
import { APP_NAME } from '../../constants/app';
import { ROUTES } from '../../constants/routes';

export default function Logo({ className = '' }) {
  return (
    <Link
      to={ROUTES.HOME}
      className={`flex items-center gap-2 transition-opacity hover:opacity-80 ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">
        P
      </span>
      <span className="hidden text-xl font-bold text-brand sm:inline">{APP_NAME}</span>
    </Link>
  );
}
