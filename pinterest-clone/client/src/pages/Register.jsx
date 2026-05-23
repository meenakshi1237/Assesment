import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/authApi';
import AuthCard from '../components/ui/AuthCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import PasswordInput from '../components/ui/PasswordInput';
import { ROUTES } from '../constants/routes';
import { APP_NAME } from '../constants/app';
import useAuth from '../hooks/useAuth';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { setUser, setToken } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.id]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await registerUser(form);
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUser(data);
      navigate(ROUTES.HOME);
    } catch (err) {
      setError(err.response?.data?.message || 'Sign up failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Create your account" subtitle={`Join ${APP_NAME} and start saving ideas`}>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} autoComplete="off">
        {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

        <Input
          label="Username"
          id="username"
          name="register-username"
          placeholder="Choose a username"
          value={form.username}
          onChange={handleChange}
          autoComplete="off"
          autoFocusFix
          required
        />
        <Input
          label="Email"
          id="email"
          name="register-email"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          autoComplete="off"
          autoFocusFix
          required
        />
        <PasswordInput
          label="Password"
          id="password"
          name="register-password"
          placeholder="At least 6 characters"
          value={form.password}
          onChange={handleChange}
          autoComplete="new-password"
          autoFocusFix
          required
        />

        <Button type="submit" className="mt-2 w-full" size="lg" disabled={loading}>
          {loading ? 'Creating account...' : 'Sign up'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="font-semibold text-brand hover:underline">
          Log in
        </Link>
      </p>
    </AuthCard>
  );
}
