import { useState } from 'react';

export default function AuthPanel({ user, loading, error, onSignIn, onSignUp, onSignOut }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSignIn(event) {
    event.preventDefault();
    onSignIn(email, password);
  }

  function handleSignUp() {
    onSignUp(email, password);
  }

  return (
    <section className="panel form-panel">
      <div className="panel-title">
        <div>
          <p className="eyebrow">Аккаунт</p>
          <h2>{user ? user.email : 'Вход'}</h2>
        </div>
      </div>

      {user ? (
        <button className="primary-action" onClick={onSignOut} disabled={loading}>
          Выйти
        </button>
      ) : (
        <form className="booking-form" onSubmit={handleSignIn}>
          <label>
            email
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              autoComplete="email"
            />
          </label>

          <label>
            password
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              autoComplete="current-password"
            />
          </label>

          <button className="primary-action" disabled={loading || !email.trim() || !password.trim()}>
            Войти
          </button>
          <button
            className="primary-action"
            type="button"
            onClick={handleSignUp}
            disabled={loading || !email.trim() || !password.trim()}
          >
            Зарегистрироваться
          </button>
        </form>
      )}

      {error && <p>{error}</p>}
    </section>
  );
}
