import React from 'react';

function Login() {
  return (
    <section id="login">
      <h2>Login</h2>
      <form onSubmit={e => { e.preventDefault(); alert('Logged in!'); }}>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </section>
  );
}

export default Login;
