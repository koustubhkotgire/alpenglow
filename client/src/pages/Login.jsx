import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthShell, { EyeIcon } from '../components/AuthShell';

export default function Login({ ownerOnly = false }) {
  const { login, loginOwner } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [remember, setRemember] = useState(true);
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const ownerMode = ownerOnly;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (ownerMode) await loginOwner(form.identifier, form.password, remember);
      else await login(form.identifier, form.password, remember);
      nav(ownerMode ? '/owner' : (loc.state?.from || '/'), { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title={ownerMode ? 'Owner sign in' : 'Welcome back'}>
      {!ownerOnly && <div className="login-modes" role="group" aria-label="Sign-in type">
        <span className="mode-btn active">Customer</span>
        <Link className="mode-btn owner-mode-link" to="/owner-login">Owner login</Link>
      </div>}
      <form onSubmit={submit}>
        <input className="pill-input" placeholder="Email or mobile number" required autoComplete="username"
          value={form.identifier} onChange={(e) => setForm({ ...form, identifier: e.target.value })} />
        <div className="pw-wrap">
          <input className="pill-input" type={show ? 'text' : 'password'} placeholder="Password" required autoComplete="current-password"
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button type="button" className="eye" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
            <EyeIcon open={show} />
          </button>
        </div>
        <button className="pill-btn" disabled={busy}>{busy ? 'SIGNING IN…' : 'SIGN IN'}</button>
        {error && <p className="auth-error" role="alert">{error}</p>}
        <div className="auth-row">
          <label><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember Me</label>
          <a href="#forgot" onClick={(e) => { e.preventDefault(); setError('Password reset is not set up yet.'); }}>Forgot Password</a>
        </div>
      </form>
      <p className="auth-switch">{ownerMode ? <>Owner account only. <Link to="/login">Customer sign in</Link> · <Link to="/">Back to shop</Link></> : <>New here? <Link to="/register">Create an account</Link> · <Link to="/">Continue as guest</Link></>}</p>
    </AuthShell>
  );
}
