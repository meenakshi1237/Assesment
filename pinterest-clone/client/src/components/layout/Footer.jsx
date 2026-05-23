import { APP_NAME, APP_TAGLINE } from '../../constants/app';

export default function Footer() {
  return (
    <footer className="hidden border-t border-gray-200 bg-white py-6 text-center text-sm text-gray-400 md:block">
      <p>
        {APP_NAME} — {APP_TAGLINE}
      </p>
    </footer>
  );
}
