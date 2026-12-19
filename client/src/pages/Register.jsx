import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthShell, { EyeIcon } from '../components/AuthShell';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', mobile: '', email: '', password: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const mobile = form.mobile.replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '');
    if (!/^[6-9]\d{9}$/.test(mobile)) return setError('Enter a valid 10-digit mobile number.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    setBusy(true);
    try {
      await register({ firstName: form.firstName, lastName: form.lastName, mobile, email: form.email, password: form.password });
      nav('/', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Create an account">
      <form onSubmit={submit}>
        <input className="pill-input" placeholder="First name" required value={form.firstName} onChange={set('firstName')} autoComplete="given-name" />
        <input className="pill-input" placeholder="Last name" required value={form.lastName} onChange={set('lastName')} autoComplete="family-name" />
        <input className="pill-input" type="tel" placeholder="Mobile number" required value={form.mobile} onChange={set('mobile')} autoComplete="tel" />
        <input className="pill-input" type="email" placeholder="Email" required value={form.email} onChange={set('email')} autoComplete="email" />
        <div className="pw-wrap">
          <input className="pill-input" type={show ? 'text' : 'password'} placeholder="Password (6+ characters)" required value={form.password} onChange={set('password')} autoComplete="new-password" />
          <button type="button" className="eye" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}><EyeIcon open={show} /></button>
        </div>
        <input className="pill-input" type={show ? 'text' : 'password'} placeholder="Confirm password" required value={form.confirm} onChange={set('confirm')} autoComplete="new-password" />
        <button className="pill-btn" disabled={busy}>{busy ? 'CREATING…' : 'REGISTER'}</button>
        {error && <p className="auth-error" role="alert">{error}</p>}
      </form>
      <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
    </AuthShell>
  );
}
