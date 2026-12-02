import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { CUSTOMER_PROFILE } from '../data/customerData';

const STORE_TAGS = [
  'Plastic Products',
  'Steel & Aluminium',
  'Tarpaulins',
  'LED Lighting',
  'Household & Stationery',
];

export default function LoginPage({ onLogin, onGuestLogin }) {
  const [email, setEmail] = useState(CUSTOMER_PROFILE.email);
  const [password, setPassword] = useState('todopro123');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
    navigate('/');
  };

  const handleGuest = () => {
    onGuestLogin();
    navigate('/');
  };

  return (
    <div className="login-page">
      <img
        src="/images/login_hero.jpg"
        alt="ToDo Pro Wholesale"
        className="login-bg-photo"
      />
      <div className="login-bg-scrim" />

      <div className="login-stage">
        {/* Top Bar */}
        <header className="login-topbar">
          <div>
            <div className="login-brand">ToDo Pro</div>
            <div className="login-brand-sub">Wholesale Mart</div>
          </div>

          <button
            type="button"
            onClick={handleGuest}
            className="login-guest-top-btn"
          >
            <span>Continue without Login</span>
            <ArrowRight size={14} />
          </button>
        </header>

        {/* Main Asymmetric Content */}
        <div className="login-body-grid">
          <div className="login-editorial">
            <div className="login-accent-line" />
            <h1 className="login-hero-heading">
              Everything Your Store Needs, Direct From Stock.
            </h1>
            <p className="login-hero-copy">
              Order bulk plasticware, heavy-gauge steel utensils, waterproof
              tarpaulins, and commercial LED lighting in seconds.
            </p>
            <div className="login-tag-row">
              {STORE_TAGS.map((tag) => (
                <span key={tag} className="login-dept-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="login-card">
            <div className="login-form-header">
              <h2 className="login-title">Sign In</h2>
              <p className="login-subtitle">
                Access your saved orders, cart, and account details.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="login-field">
                <label htmlFor="login-email">Email Address</label>
                <div className="login-input-wrap">
                  <Mail size={16} color="#64748b" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 6,
                  }}
                >
                  <label htmlFor="login-password" style={{ marginBottom: 0 }}>
                    Password
                  </label>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#64748b',
                      cursor: 'pointer',
                    }}
                  >
                    Forgot password?
                  </span>
                </div>
                <div className="login-input-wrap">
                  <Lock size={16} color="#64748b" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      color: '#64748b',
                      display: 'flex',
                    }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary-yellow"
                style={{
                  width: '100%',
                  padding: '13px 18px',
                  fontSize: 14.5,
                  marginTop: 4,
                }}
              >
                <span>Log In</span>
                <ArrowRight size={16} />
              </button>

              <p
                style={{
                  textAlign: 'center',
                  fontSize: 13,
                  color: '#64748b',
                  marginTop: 4,
                }}
              >
                New here?{' '}
                <span
                  style={{
                    fontWeight: 700,
                    color: '#09090b',
                    cursor: 'pointer',
                  }}
                >
                  Register now
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
