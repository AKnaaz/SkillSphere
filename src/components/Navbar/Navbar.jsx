import React, { use, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import logo from "../../assets/logo...jpg"
import { IoMoonOutline } from "react-icons/io5";
import { MdOutlineWbSunny } from "react-icons/md";
import { AuthContext } from '../../provider/AuthProvider';
import Swal from 'sweetalert2';

const Navbar = () => {

  const [darkMode, setDarkMode] = useState(false);
  const {user, logOut} = use(AuthContext)
  console.log(user)

  const handleLogOut = () => {
    console.log("plz")
    logOut().then(() => {
  Swal.fire({
          icon: 'success',
          title: 'Logout Successful',
          text: 'You have been logged out.',
        });
}).catch((error) => {
  Swal.fire({
          icon: 'error',
          title: 'Logout Failed',
          text: error.message,
        });
});
  }

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="navbar shadow-sm border-b-2" 
    style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
    >
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost text-white lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-black text-white rounded-box z-1 mt-3 w-52 p-2 shadow">
        <NavLink to="/" className={({isActive}) => isActive? ' font-bold' : ''}><a>Home</a></NavLink>
        <NavLink to="/addTasks" className={({isActive}) => isActive? ' font-bold' : ''}><a>Add Tasks</a></NavLink>
        <NavLink to="/browser" className={({isActive}) => isActive? ' font-bold' : ''}><a>Browse Tasks</a></NavLink>
        <NavLink to="/post" className={({isActive}) => isActive? ' font-bold' : ''}><a>My Posted Tasks</a></NavLink>
      </ul>
    </div>
    <img className='w-10' src={logo} alt="" />
    <h1 className="app text-xl">SkillSphere</h1>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 flex gap-4">
      <NavLink to="/" className={({isActive}) => isActive? 'underline underline-offset-8 font-bold' : ''}><a>Home</a></NavLink>
      <NavLink to="/addTasks" className={({isActive}) => isActive? 'underline underline-offset-8 font-bold' : ''}><a>Add Tasks</a></NavLink>
      <NavLink to="/browser" className={({isActive}) => isActive? 'underline underline-offset-8 font-bold' : ''}><a>Browse Tasks</a></NavLink>
      <NavLink to="/post" className={({isActive}) => isActive? 'underline underline-offset-8 font-bold' : ''}><a>My Posted Tasks</a></NavLink>
    </ul>
  </div>
 
    <div className="navbar-end">
        
    <button onClick={toggleTheme} className='mr-3'>
      {darkMode ? <MdOutlineWbSunny className='text-purple-700' size={25}/> : <IoMoonOutline className='text-purple-700' size={25}/>}
    </button>

    {
  user ? (
    <div className="flex items-center gap-3">

        <div className="relative group mr-2">
      <img
        className="w-10 h-10 rounded-full cursor-pointer bg-purple-700"
        src={user.photoURL || ""}
        alt="User"
      />
      <span className="absolute top-5 left-1/2 -translate-x-1/2 bg-white text-black text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 transition-all duration-200 z-50 whitespace-nowrap">
        {user.displayName}
      </span>
    </div>

    <button onClick={handleLogOut} className="btn bg-purple-700 text-white">Logout</button>

    </div>
  ) : (
    <div className="flex items-center gap-3">
      <Link to="/login" className="btn bg-purple-700 text-white">Login</Link>
      <Link to="/signup" className="btn bg-purple-700 text-white">Sign Up</Link>
    </div>
  )
}
    </div>


 
</div>
  );
};

export default Navbar;