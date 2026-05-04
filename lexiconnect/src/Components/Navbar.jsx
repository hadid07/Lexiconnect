import React, { useContext, useEffect } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthContext from '../Context/Authswitching'

import {Bell,BellFill,Gear, GearFill} from 'react-bootstrap-icons';
import LoginContext from '../Context/LoginContext';
import UserContext from '../Context/UserContext';
// import LoginContext from '../Context/islogin';

const Navbar = () => {
  
  

  const {authswitch,setAuthswitch} = useContext(AuthContext);
  const {isLogin,setIsLogin} = useContext(LoginContext);
  // const {usercontext,setUsercontext} = useContext(UserContext);

  // setIslogin('true');
  const navigate = useNavigate();
  const login = ()=>{
    setAuthswitch('login');
    navigate('/auth');
  }
  const signup = ()=>{
    setAuthswitch('signup');
    navigate('/auth');
  }
  console.log(isLogin);
  return (
    <>
        <div className=' mx-5 vh-10 d-flex flex-row justify-content-between'>
            <div>
                <img src="/images/logo.png" alt="logo"  style={{width:'15vw' }}/>
            </div>
            {
              isLogin ? 

             <div className='d-flex justify-content-between align-items-center'>
  <div className=''>
    <Bell size={20} className='mx-2'/>
  </div>
  <div>
    <Gear size={20} className='mx-2' />
  </div>
  <div className='mx-2 d-flex justify-content-between align-items-center'> 
    <div 
      style={{ 
        width: '2vw', 
        height: '2vw', 
        borderRadius: '50%', 
        overflow: 'hidden' 
      }}
    >
      <img 
        src="/images/profile.jpg" 
        alt="" 
        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
      />
    </div>
    <div className='ms-2 ' style={{fontSize:'1vw'}}>{usercontext.name }</div> 
  </div>
</div>

              :

            <div className='d-flex align-items-center'>
              
                <div className='btn mx-1 px-4 ' style={{backgroundColor:'#33A1C1', color:'white', borderRadius:'70px'}} onClick={login} > Login </div>
              
                <div className='btn mx-1 px-4 border border-dark' style={{backgroundColor:'', color:'black', borderRadius:'70px'}} onClick={signup} >Sign Up</div>
            </div>
            }
            

        </div>
    </>
  )
}

export default Navbar