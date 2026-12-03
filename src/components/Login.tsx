
import { useState } from 'react';
import {
  ShieldCheck,
  UserRound,
  ArrowUpRight
} from 'lucide-react';
import type { Role } from '../types';
import { login, setToken } from '../services/auth';

interface LoginProps {
  onLogin: (role: Role, apiUser: {
    id: string;
    name: string;
    email: string;
    role: Role;
    department: string;
  }) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [role, setRole] = useState<Role>('Admin');
  const [email, setEmail] = useState('admin@stackly.com');
  const [password, setPassword] = useState('pass');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid work email.');
      return;
    }

    try {
      setLoading(true);

      // Calls the service; the mock fetch (or real backend) handles the request.
      const res = await login({ email: email.trim(), password });

      // Service returns { user, token } on success (mock and real contract).
      const body = res && typeof res === 'object' && 'user' in res ? res : {} as any;
      if (!body?.user || !body?.token) {
        setError(body?.message || 'Invalid server response.');
        return;
      }

      // Store token via service helper
      setToken((body.token as any) ?? '');

      // Normalise role from backend shape
      const backendRole = ((body.user as any)?.role ?? '').toString();
      let frontendRole: Role;
      const roleUpper = backendRole.toUpperCase();
      if (roleUpper === 'ADMIN' || roleUpper === 'HR') frontendRole = 'Admin';
      else if (roleUpper === 'EMPLOYEE') frontendRole = 'Employee';
      else {
        setError('Unauthorized user role.');
        return;
      }

      // Ensure the selected role matches the authenticated role
      if (frontendRole !== role) {
        setError(`Please select the ${frontendRole} login option.`);
        return;
      }

      // Hand the fresh user object to the app for state update
      onLogin(frontendRole, {
        id: String((body.user as any)?.id ?? (body.user as any)?._id ?? ''),
        name: (body.user as any)?.name ?? '',
        email: (body.user as any)?.email ?? '',
        role: frontendRole,
        department: (body.user as any)?.department ?? '',
      });

    } catch (err: any) {
      setError(err?.message || 'Unable to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="login">
      <div className="login-art">
        <div className="brand">
          <b className="logo">S</b>
          <span>
            <strong>STACKLY</strong>
            <small>PEOPLE & CULTURE</small>
          </span>
        </div>

        <div className="art-copy">
          <small>PEOPLE FIRST. ALWAYS.</small>
          <h1>Great teams<br />make <em>great things.</em></h1>
          <p>
            A simpler way to bring your people, work and workplace together.
          </p>
        </div>

        <label>WORK BETTER, TOGETHER.</label>
      </div>

      <div className="login-right">
        <form onSubmit={handleLogin}>
          <div className="login-mark">
            <b className="logo">S</b> STACKLY
          </div>

          <small className="eyebrow">WELCOME BACK</small>
          <h2>Sign in to your account</h2>
          <p>Enter your details to access your workspace.</p>

          <label className="label">Sign in as</label>

          <div className="role-tabs">
            <button
              type="button"
              className={role === 'Admin' ? 'chosen' : ''}
              disabled={loading}
              onClick={() => {
                setRole('Admin');
                setEmail('admin@stackly.com');
                setError('');
              }}
            >
              <ShieldCheck /> Admin / HR
            </button>

            <button
              type="button"
              className={role === 'Employee' ? 'chosen' : ''}
              disabled={loading}
              onClick={() => {
                setRole('Employee');
                setEmail('aarav@stackly.com');
                setError('');
              }}
            >
              <UserRound /> Employee
            </button>
          </div>

          <label className="label">Work email</label>

          <input
            type="email"
            value={email}
            onChange={e => {
              setEmail(e.target.value);
              setError('');
            }}
            placeholder="Enter your work email"
            required
            disabled={loading}
          />

          <label className="label">Password</label>

          <input
            type="password"
            value={password}
            onChange={e => {
              setPassword(e.target.value);
              setError('');
            }}
            placeholder="Enter your password"
            required
            disabled={loading}
          />

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          <button
            className="submit"
            type="submit"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign in'}
            {!loading && <ArrowUpRight />}
          </button>

          <div className="demo">
            <b>Demo access</b>
            <span>
              Select your role and enter the credentials provided by your
              administrator.
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
