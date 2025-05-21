import { AuthContext } from '../provider/AuthProvider';
import React, { use } from 'react';
import { Link } from 'react-router';

const SignUp = () => {

  const {createUser, setUser} = use(AuthContext)

  const handleSignUp = (e) => {
    e.preventDefault();
    console.log(e.target)
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    console.log({name, photo, email, password})
    createUser(email, password)
    .then((result) => {
      const user = result.user
      setUser(user)
      // console.log(user)
    })
    .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorCode, errorMessage)
  });
  }
    return (
        <div className="hero min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="card w-full max-w-sm shrink-0 shadow-2xl p-5">
      <h1 className='text-center font-semibold text-2xl'>Sign Up Your Account</h1>
      <form onSubmit={handleSignUp} className="card-body">
        <fieldset className="fieldset">

          <label className="label" style={{ color: "var(--text-color)" }}>Name</label>
          <input name='name' type="text" className="input" placeholder="Name" required 
            style={{ 
                backgroundColor: "var(--bg-color)", 
                color: "var(--text-color)",
                border: "1px solid #ccc",
                padding: "8px",
                borderRadius: "4px"
            }}
          />  

          <label className="label" style={{ color: "var(--text-color)" }}>Photo URL</label>
          <input name='photo' type="text" className="input" placeholder="Photo URL" required   
            style={{ 
                    backgroundColor: "var(--bg-color)", 
                    color: "var(--text-color)",
                    border: "1px solid #ccc",
                    padding: "8px",
                    borderRadius: "4px"
                }}
          />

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
          <input name='password' type="password" className="input" placeholder="Password" required 
                style={{ 
                backgroundColor: "var(--bg-color)", 
                color: "var(--text-color)",
                border: "1px solid #ccc",
                padding: "8px",
                borderRadius: "4px"
            }}
          />

          <button type='submit' className="btn bg-purple-700 text-white mt-4">Sign Up</button>
          <p className='font-semibold text-center pt-5'>Already Have An Account ? <Link to="/login" className='text-blue-600'>Login</Link> </p>
        </fieldset>
      </form>
    </div>
  </div>
</div>
    );
};

export default SignUp;