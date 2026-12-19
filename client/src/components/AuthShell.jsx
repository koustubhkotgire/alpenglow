// Full-screen mountain background + centered form, shared by Login and Register.
export default function AuthShell({ title, children }) {
  return (
    <div className="auth-bg">
      <div className="auth-box">
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}

export function EyeIcon({ open }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
      {!open && <path d="M3 3l18 18" />}
    </svg>
  );
}
