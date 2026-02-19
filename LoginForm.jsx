import { useState } from "react"; 

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const validPassword = "react123";
  const validEmail = "student@example.com";

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (password === validPassword && email === validEmail) {
      setMessage("login successful");
    }
    else {
      setMessage("Incorrect email or password");
    }
  };

  return(
          <div class="main-box">
    <h1>Login</h1>
    <form onSubmit={handleSubmit}>
      <label for="email">Email</label>
      <input type="email" id="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)}  />
      <label for="password">Password</label>
      <input type="password" id="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      <input type="submit" value="Login" />
    </form>
    {message && <p>{message}</p>}
  </div>
  );
}

export default LoginForm;