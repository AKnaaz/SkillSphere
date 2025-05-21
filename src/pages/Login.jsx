import React from 'react';
import { Link } from 'react-router';

const Login = () => {
  return (
    <div className="hero min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="card w-full max-w-sm shrink-0 shadow-2xl p-5">
      <h1 className='text-center font-semibold text-2xl'>Login Your Account</h1>
      <div className="card-body">
        <fieldset className="fieldset">

          <label className="label" style={{ color: "var(--text-color)" }}>Email</label>
          <input type="email" className="input" placeholder="Email" 
              style={{ 
                backgroundColor: "var(--bg-color)", 
                color: "var(--text-color)",
                border: "1px solid #ccc",
                padding: "8px",
                borderRadius: "4px"
            }}
          />

          <label className="label" style={{ color: "var(--text-color)" }}>Password</label>
          <input type="password" className="input" placeholder="Password" 
              style={{ 
                backgroundColor: "var(--bg-color)", 
                color: "var(--text-color)",
                border: "1px solid #ccc",
                padding: "8px",
                borderRadius: "4px"
            }}
          />

          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn bg-purple-700 text-white mt-4">Login</button>
          <p className='font-semibold text-center pt-5'>Don't Have An Account ? <Link to="/signup" className='text-blue-600'>Sign Up</Link> </p>
        </fieldset>
      </div>
    </div>
  </div>
</div>
  );
};

export default Login;