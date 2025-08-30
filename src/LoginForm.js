import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const validEmail = 'user@example.com';
  const validPassword = '123456';

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === validEmail && password === validPassword) {
      setError('');
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className='container'>
      <div className='form-container'>
        <div className='toggle-btn'>
          <button className={isLogin ? 'active' : ''} onClick={() => setIsLogin(true)}>
            Login
          </button>
          <button className={!isLogin ? 'active' : ''} onClick={() => setIsLogin(false)}>
            SignUp
          </button>
        </div>

        {isLogin ? (
          <form className='form' onSubmit={handleLogin}>
            <h2>Login Form</h2>
            <input
              type='email'
              placeholder='Enter email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type='password'
              placeholder='Enter Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <a href='#'>Forget password</a>
            <button type='submit' className='submit'>
              Login
            </button>
            <p>
              Not a member? <a href='#' onClick={() => setIsLogin(false)}>Sign Up Now</a>
            </p>
          </form>
        ) : (
          <div className='form'>
            <h2>SignUp Form</h2>
            <input type='email' placeholder='Enter email' />
            <input type='password' placeholder='Enter Password' />
            <input type='password' placeholder='Confirm Password' />
            <button className='submit'>SignUp</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginForm;
