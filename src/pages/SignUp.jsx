import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { AuthContext } from '../provider/AuthProvider';
import React, { use } from 'react';
import { FaGoogle } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const SignUp = () => {

  const {createUser, setUser, updateUser} = use(AuthContext)
  const navigate = useNavigate();

  const auth = getAuth();
    const provider = new GoogleAuthProvider();

    const handleGoogle = () => {
        signInWithPopup(auth, provider ).then((result) => {
            setUser(result.user)

        Swal.fire({
        icon: 'success',
        title: 'sign Up Successful',
        text: `Welcome, ${result.user.displayName}!`,
        confirmButtonColor: '#3085d6'
      });
        }).catch((error) => {
            Swal.fire({
                    icon: 'error',
                    title: 'Sign Up Failed',
                    text: error.message,
                    confirmButtonColor: '#d33'
                  });
        })
    }

  const handleSignUp = (e) => {
    e.preventDefault();
    console.log(e.target)
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const isValidLength = password.length >= 6;

    if (!hasUppercase || !hasLowercase || !isValidLength) {
        let message = 'Password must:';
        if (!hasUppercase) message += '\n- include at least one uppercase letter';
        if (!hasLowercase) message += '\n- include at least one lowercase letter';
        if (!isValidLength) message += '\n- be at least 6 characters long';
    
        
        Swal.fire({
            icon: 'error',
            title: 'Weak Password',
            text: message,
        });
        return;
    }

    createUser(email, password)
    .then((result) => {
      const user = result.user
      updateUser({displayName: name, photoURL: photo}).then(() => {
        setUser({...user, displayName: name, photoURL: photo})
        navigate("/")
      })
      .catch((error) => {
                // console.log(error);
                setUser(user);
            });
    })
    .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    
    Swal.fire({
        icon: 'error',
        title: 'Sign Up Failed',
        text: errorMessage, errorCode,
    });
  });
  }
    return (
        <div className="hero min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="card w-full max-w-sm shrink-0 shadow-2xl p-5">
      <h1 className='text-center font-semibold text-2xl'>Sign Up Your Account</h1>
      <form onSubmit={handleSignUp} className="card-body">

        <button onClick={handleGoogle} className="btn bg-white text-black border-[#e5e5e5]">
          <span className='text-blue-500'><FaGoogle /> </span>  Register with Google
        </button>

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