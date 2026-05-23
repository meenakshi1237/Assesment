import { Link, Outlet } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import Logo from '../ui/Logo';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-orange-50">
      <header className="px-4 py-5 sm:px-6">
        <Logo />
      </header>

      <div className="mx-auto flex min-h-[calc(100vh-88px)] max-w-6xl flex-col items-center justify-center px-4 pb-12 lg:flex-row lg:gap-16">
        <section className="mb-10 hidden max-w-md lg:block">
          <h2 className="text-4xl font-bold leading-tight text-gray-900">
            Find inspiration for your next idea
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Save pins, explore creative ideas, and build your own mood boards.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            {['Design', 'Food', 'Travel', 'DIY'].map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white px-4 py-2 text-center text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-100"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        <div className="relative z-10 w-full max-w-md shrink-0">
          <Outlet />
        </div>
      </div>

      <p className="pb-6 text-center text-sm text-gray-500">
        <Link to={ROUTES.HOME} className="font-medium text-brand hover:underline">
          Back to home
        </Link>
      </p>
    </div>
  );
}
