import React, { useState } from 'react';
import './LoginSignup.css'; // Ensure the correct CSS file is imported

// Importing icons
import user_icon from '../Assets/person.png';  // Ensure correct path to images
import email_icon from '../Assets/email.png';
import password_icon from '../Assets/password.png';

const LoginSignup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(false); // Toggle between Login/Signup

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      console.log('Login with', { email, password });
    } else {
      console.log('Signup with', { username, email, password });
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">{isLogin ? 'Login' : 'Signup'}</div>
        <div className="underline"></div>
      </div>

      <form className="inputs" onSubmit={handleSubmit}>
        {/* Username field for Signup */}
        {!isLogin && (
          <div className="input">
            <img src={user_icon} alt="User Icon" />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
        )}

        {/* Email field for both Login and Signup */}
        <div className="input">
          <img src={email_icon} alt="Email Icon" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password field for both Login and Signup */}
        <div className="input">
          <img src={password_icon} alt="Password Icon" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">{isLogin ? 'Login' : 'Signup'}</button>
      </form>

      <div className="switch-form">
        <span onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? Signup" : "Already have an account? Login"}
        </span>
      </div>
    </div>
  );
};

export default LoginSignup;
