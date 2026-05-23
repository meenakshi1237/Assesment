import { useState } from 'react';
import { FiHome, FiLogOut, FiMenu, FiPlus, FiSearch, FiUser, FiX } from 'react-icons/fi';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ROUTES, getProfilePath } from '../../constants/routes';
import useAuth from '../../hooks/useAuth';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import Logo from '../ui/Logo';

const navLinkClass = ({ isActive }) =>
  `flex h-11 w-11 items-center justify-center rounded-full transition-all duration-200 ${
    isActive ? 'bg-black text-white' : 'text-gray-700 hover:bg-gray-100'
  }`;

function MobileNavLink({ to, children, onClick, active }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
        active ? 'bg-brand/10 text-brand' : 'text-gray-700 hover:bg-gray-100'
      }`}
    >
      {children}
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const profilePath = user ? getProfilePath(user.username) : ROUTES.LOGIN;
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/90 backdrop-blur-md">
        <nav className="mx-auto flex max-w-[1600px] items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
          <Logo />

          <div className="hidden flex-1 justify-center md:flex">
            <div className="relative w-full max-w-xl">
              <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                placeholder="Search for ideas"
                className="w-full rounded-full bg-gray-100 py-3 pl-11 pr-4 text-sm outline-none transition-all duration-200 placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:ring-brand/10"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100 md:hidden"
            aria-label="Toggle search"
          >
            <FiSearch size={20} />
          </button>

          <div className="hidden items-center gap-1 md:flex">
            <NavLink to={ROUTES.HOME} className={navLinkClass} aria-label="Home">
              <FiHome size={22} />
            </NavLink>
            <Link to={ROUTES.CREATE_POST}>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-900 text-white transition hover:bg-gray-800">
                <FiPlus size={22} />
              </span>
            </Link>
            <NavLink to={profilePath} className={navLinkClass} aria-label="Profile">
              {isAuthenticated && user?.avatar ? (
                <Avatar src={user.avatar} alt={user.username} size="sm" className="h-8 w-8" />
              ) : (
                <FiUser size={22} />
              )}
            </NavLink>
          </div>

          {isAuthenticated ? (
            <Button variant="outline" size="sm" className="hidden sm:inline-flex" onClick={logout}>
              <FiLogOut className="mr-1 inline" />
              Log out
            </Button>
          ) : (
            <Link to={ROUTES.LOGIN} className="hidden sm:block">
              <Button variant="outline" size="sm">
                Log in
              </Button>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100 md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </nav>

        {searchOpen && (
          <div className="border-t border-gray-100 px-4 pb-3 md:hidden">
            <div className="relative">
              <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                placeholder="Search for ideas"
                autoFocus
                className="w-full rounded-full bg-gray-100 py-2.5 pl-11 pr-4 text-sm outline-none focus:ring-4 focus:ring-brand/10"
              />
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={closeMenu}
            aria-label="Close menu overlay"
          />
          <div className="absolute right-0 top-0 flex h-full w-72 flex-col bg-white p-6 shadow-2xl animate-fade-in">
            <div className="mb-8 flex items-center justify-between">
              <Logo />
              <button type="button" onClick={closeMenu} className="rounded-full p-2 hover:bg-gray-100">
                <FiX size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <MobileNavLink to={ROUTES.HOME} onClick={closeMenu} active={location.pathname === ROUTES.HOME}>
                Home
              </MobileNavLink>
              <MobileNavLink to={ROUTES.CREATE_POST} onClick={closeMenu} active={location.pathname === ROUTES.CREATE_POST}>
                Create Pin
              </MobileNavLink>
              <MobileNavLink to={profilePath} onClick={closeMenu} active={location.pathname.startsWith('/profile')}>
                Profile
              </MobileNavLink>
              {!isAuthenticated && (
                <>
                  <MobileNavLink to={ROUTES.LOGIN} onClick={closeMenu} active={location.pathname === ROUTES.LOGIN}>
                    Log in
                  </MobileNavLink>
                  <MobileNavLink to={ROUTES.REGISTER} onClick={closeMenu} active={location.pathname === ROUTES.REGISTER}>
                    Sign up
                  </MobileNavLink>
                </>
              )}
            </div>

            <div className="mt-auto pt-6">
              {isAuthenticated ? (
                <Button className="w-full" onClick={() => { logout(); closeMenu(); }}>
                  Log out
                </Button>
              ) : (
                <Link to={ROUTES.REGISTER} onClick={closeMenu}>
                  <Button className="w-full">Get started</Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-gray-200 bg-white/95 px-2 py-2 backdrop-blur-md md:hidden">
        <NavLink to={ROUTES.HOME} className={navLinkClass} aria-label="Home">
          <FiHome size={22} />
        </NavLink>
        <Link to={ROUTES.CREATE_POST} aria-label="Create">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-900 text-white">
            <FiPlus size={22} />
          </span>
        </Link>
        <NavLink to={profilePath} className={navLinkClass} aria-label="Profile">
          <FiUser size={22} />
        </NavLink>
      </nav>
    </>
  );
}
