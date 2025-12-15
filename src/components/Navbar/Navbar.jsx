import React, { useEffect, useRef } from 'react'
import './Navbar.css';
import logo from '../../assets/logo.png';
import search_icon from '../../assets/search_icon.svg';
import bell_icon from '../../assets/bell_icon.svg';
import profile_img from '../../assets/profile_img.png';
import caret_icon from '../../assets/caret_icon.svg';
import { logout } from '../../firebase';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navRef = useRef(); /* to reference navbar for future use if needed */
  const navigate = useNavigate(); /* for navigation to login on logout */

  useEffect(()=> {
    const handleScroll = () => { /* adding scroll event listener to window */
      if(window.scrollY >= 80){ /* if scrollY is more than 80px */
        navRef.current.classList.add('nav-dark'); /* add nav-dark class to navbar  or else remove nav-dark*/
      } else {
        navRef.current.classList.remove('nav-dark') 
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  },[])

  return (
    <div ref={navRef} className='navbar'>
      <div className='navbar-left'>
         <img src={logo} alt="" /> 
         <ul>
            <li>Home</li>
            <li>TV Shows</li>
            <li>Movies</li>
            <li>New & Popular</li>
            <li>My List</li>        
            <li>Browse by Languages</li>
         </ul>
      </div>
       
      <div className='navbar-right'>
            <img className='icons' src={search_icon} alt="" />
            <p>Children</p>
            <img src={bell_icon} alt="" className='icons'/>
            <div className='navbar-profile'>
                <img src={profile_img} alt="" className='profile' />
                <img src={caret_icon} alt="" className='profile' />
                <div className='dropdown'>
                    <p onClick={()=> {logout(); navigate('/login');}} className='sign-out'>Sign Out of Netflix</p>
                </div>

            </div>
        </div> 

        </div>
  )
}

export default Navbar