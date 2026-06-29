import React from 'react';

export default function SignIn() {
  return (
    <div>
      <h1>Merchant sign in</h1>
      <form>
        <label>Email<input type="email" /></label>
        <label>Password<input type="password" /></label>
        <button type="submit">Sign in</button>
      </form>
    </div>
  );
}
