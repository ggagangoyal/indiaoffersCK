import React from 'react';

export default function SignUp() {
  return (
    <div>
      <h1>Create account</h1>
      <form>
        <label>Email<input type="email" /></label>
        <label>Password<input type="password" /></label>
        <button type="submit">Create account</button>
      </form>
    </div>
  );
}
