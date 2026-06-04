import React, { useState } from 'react';
import { CREDENTIALS } from '../data';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      if (username === CREDENTIALS.username && password === CREDENTIALS.password) {
        onLogin();
      } else {
        setError('Invalid credentials. Try admin / ev2024');
        setLoading(false);
      }
    }, 800);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .login-wrapper {
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #050d1a;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          overflow: hidden;
          padding: 16px;
        }

        .login-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,240,180,0.12) 0%, transparent 70%),
            radial-gradient(ellipse 60% 50% at 80% 100%, rgba(0,120,255,0.10) 0%, transparent 60%);
          pointer-events: none;
        }

        .login-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 20px;
          padding: 40px 36px;
          width: 100%;
          max-width: 420px;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          position: relative;
          z-index: 1;
          box-shadow: 0 32px 80px rgba(0,0,0,0.5);
        }

        .login-logo-area {
          text-align: center;
          margin-bottom: 32px;
        }

        .login-logo-icon {
          font-size: clamp(32px, 8vw, 44px);
          display: block;
          margin-bottom: 8px;
        }

        .login-logo-text {
          font-family: 'Syne', sans-serif;
          font-size: clamp(26px, 7vw, 34px);
          font-weight: 800;
          color: #00f0b4;
          letter-spacing: 6px;
        }

        .login-logo-sub {
          color: rgba(255,255,255,0.4);
          font-size: clamp(10px, 2.5vw, 12px);
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 4px;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .login-field-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .login-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          color: rgba(255,255,255,0.5);
          text-transform: uppercase;
        }

        .login-input {
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 10px;
          padding: 13px 16px;
          color: #fff;
          font-size: clamp(14px, 3.5vw, 15px);
          outline: none;
          transition: border 0.2s, background 0.2s;
          font-family: 'DM Sans', sans-serif;
          width: 100%;
          -webkit-appearance: none;
          appearance: none;
        }

        .login-input:focus {
          border-color: rgba(0,240,180,0.4);
          background: rgba(255,255,255,0.08);
        }

        .login-error {
          color: #ff6b6b;
          font-size: 13px;
          background: rgba(255,107,107,0.1);
          padding: 10px 14px;
          border-radius: 8px;
          border: 1px solid rgba(255,107,107,0.2);
          line-height: 1.4;
        }

        .login-btn {
          background: linear-gradient(135deg, #00f0b4, #00a8ff);
          border: none;
          border-radius: 10px;
          padding: 14px;
          color: #050d1a;
          font-size: clamp(14px, 3.5vw, 15px);
          font-weight: 700;
          font-family: 'Syne', sans-serif;
          cursor: pointer;
          letter-spacing: 1px;
          margin-top: 4px;
          transition: opacity 0.2s, transform 0.1s;
          width: 100%;
          touch-action: manipulation;
        }

        .login-btn:active {
          transform: scale(0.98);
        }

        .login-btn:disabled {
          opacity: 0.7;
          cursor: default;
        }

        .login-hint {
          text-align: center;
          color: rgba(255,255,255,0.25);
          font-size: clamp(11px, 2.8vw, 12px);
          margin-top: 22px;
        }

        .login-hint b {
          color: rgba(255,255,255,0.45);
        }

        @media (max-width: 380px) {
          .login-card {
            padding: 28px 20px;
            border-radius: 16px;
          }
        }
      `}</style>

      <div className="login-wrapper">
        <div className="login-bg" />
        <div className="login-card">
          <div className="login-logo-area">
            <span className="login-logo-icon">⚡</span>
            <h1 className="login-logo-text">VOLTIQ</h1>
            <p className="login-logo-sub">EV Analytics Platform</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-field-group">
              <label className="login-label">Username</label>
              <input
                className="login-input"
                type="text"
                value={username}
                onChange={e => { setUsername(e.target.value); setError(''); }}
                placeholder="admin"
                autoComplete="username"
              />
            </div>

            <div className="login-field-group">
              <label className="login-label">Password</label>
              <input
                className="login-input"
                type="password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            {error && <div className="login-error">{error}</div>}

            <button className="login-btn" type="submit" disabled={loading}>
              {loading ? 'Authenticating...' : 'Sign In →'}
            </button>
          </form>

          <p className="login-hint">
            Demo credentials: <b>admin</b> / <b>ev2024</b>
          </p>
        </div>
      </div>
    </>
  );
}