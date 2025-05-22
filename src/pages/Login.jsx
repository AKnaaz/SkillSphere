import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { AuthContext } from '../provider/AuthProvider';
import React, { use, useState } from 'react';
import { FaGoogle } from 'react-icons/fa6';
import { Link, useLocation, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const Login = () => {

  
    const auth = getAuth();
    const provider = new GoogleAuthProvider();

    const handleGoogle = () => {
        signInWithPopup(auth, provider ).then((result) => {
             Swal.fire({
        icon: 'success',
        title: 'Login Successful',
        text: `Welcome, ${result.user.displayName}!`,
        confirmButtonColor: '#3085d6'
      });
            })
            .catch((error) => {
      
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.message,
        confirmButtonColor: '#d33'
      });
    });
        }

  const [error, setError] = useState("");
  const {signIn} = use(AuthContext)
  const location = useLocation()
  const navigate = useNavigate()
  console.log(location)

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    signIn(email, password)
    .then((result) => {
      const user = result.user
      console.log(user)
      navigate(`${location.state? location.state : "/"}`)
    })
    .catch((error) => {
    const errorCode = error.code;
    setError(errorCode)
  });
  }
  return (
    <div className="hero min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="card w-full max-w-sm shrink-0 shadow-2xl p-5">
      <h1 className='text-center font-semibold text-2xl'>Login Your Account</h1>
      <form onSubmit={handleLogin} className="card-body">

        <button onClick={handleGoogle} className="btn bg-white text-black border-[#e5e5e5]">
         <span className='text-blue-500'><FaGoogle /> </span>  Login with Google
        </button>

        <fieldset className="fieldset">

          <label className="label" style={{ color: "var(--text-color)" }}>Email</label>
          <input name='email' type="email" className="input" placeholder="Email" required
              style={{ 
                backgroundColor: "var(--bg-color)", 
                color: "var(--text-color)",
                border: "1px solid #ccc",
                padding: "8px",
                borderRadius: "4px"
            }}
          />

          <label className="label" style={{ color: "var(--text-color)" }}>Password</label>
          <input name='password' type="password" className="input" required placeholder="Password" 
              style={{ 
                backgroundColor: "var(--bg-color)", 
                color: "var(--text-color)",
                border: "1px solid #ccc",
                padding: "8px",
                borderRadius: "4px"
            }}
          />

          <div><a className="link link-hover">Forgot password?</a></div>

          {error && <p className='text-sm text-red-400'>{error}</p>}

          <button type='submit' className="btn bg-purple-700 text-white mt-4">Login</button>

          <p className='font-semibold text-center pt-5'>Don't Have An Account ? <Link to="/signup" className='text-blue-600'>Sign Up</Link> </p>
        </fieldset>
      </form>
    </div>
  </div>
</div>
  );
};

export default Login;