import React from 'react';

function Signup() {
  return (
    <section id="signup">
      <h2>Sign Up</h2>
      <form onSubmit={e => { e.preventDefault(); alert('Account created!'); }}>
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Sign Up</button>
      </form>
    </section>
  );
}

export default Signup;
