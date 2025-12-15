import React, { useEffect } from 'react';
import Home from './pages/Home/Home';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Login from './pages/Login/Login';
import Player from './pages/Player/Player';
import { getAuth, onAuthStateChanged } from 'firebase/auth'; /* import getAuth and onAuthStateChanged from firebase/auth for auth state listener */
import { ToastContainer } from 'react-toastify';

const App = () => {

  const navigate = useNavigate();

  useEffect(()=> {
    onAuthStateChanged(getAuth(), async (user)=> {
      if(user){
        console.log("Logged In");
        navigate('/');
      } else {
        console.log("Logged Out");
        navigate('/login')
      }
    })
  },[navigate])



  return (
    <div>
       <ToastContainer theme='dark'/>
    <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/player/:id' element={<Player />} />
    
    </Routes>
      </div>
  );
};

export default App;

