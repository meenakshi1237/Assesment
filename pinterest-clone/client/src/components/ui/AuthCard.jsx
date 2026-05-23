export default function AuthCard({ children, title, subtitle }) {
  return (
    <div className="relative z-20 w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-gray-200/60 ring-1 ring-gray-100">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-gray-500">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
