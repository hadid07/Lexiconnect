// import React, { useContext, useEffect } from 'react'
// import Navbar from '../Components/Navbar'
// import '../App.css'
// import LandingPage_2 from '../Components/LandingPage/LandingPage_2'
// import LandingPage_3 from '../Components/LandingPage/LandingPage_3'
// import LandingPage_4 from '../Components/LandingPage/LandingPage_4'
// import LandingPage_5 from '../Components/LandingPage/LandingPage_5'
// import LandingPage_6 from '../Components/LandingPage/LandingPage_6'
// import UserContext from '../Context/UserContext'
// import LoginContext from '../Context/LoginContext'

// const LandingPage = () => {
//   const {usercontext,setUsercontext} = useContext(UserContext);
//   const {isLogin,setIsLogin} = useContext(LoginContext);
//   useEffect(()=>{
//     const getuser = ()=>{
//       const token = localStorage.getItem('token');
//       if(token){
//         const user = JSON.parse(atob(token.split('.')[1]));
//         setUsercontext(user);
//         console.log(usercontext);
//         setIsLogin(true);
//       }
//       else{
//         setIsLogin(false);
//       }
//     }
//     getuser();
//   },[])
//   return (
//     <>
//       <Navbar />
//       {/* Hero Sectio */}
//       <div style={{height:'90vh'}} className=' d-flex flex-row ' >
//         {/* Left Side */}
//         <div className='' style={{ width: '50%' }}>

//             <div className='m-5' style={{}}>
//           <h3 className='my-4 fs-1 fw-bold center LP-Heading' style={{ width: '70%', color: '#1B4B65', fontFamily:'poppins, sans-serif' }} >Elevate Your Legal
//             Strategy Partner
//             To Consult</h3>
//           <p className='my-4' style={{color:'#4F4F4F'}}>
//             We are here to help you take care of your legality with the best service especially for you.
//           </p>
//           <div className='btn my-4' style={{backgroundColor:'#33A1C1', color:'white', borderRadius:'70px'}}>
//             Start Legal Consultation
//           </div>
//            </div>

//             </div>

//         {/* Right Side */}
//         <div className='' style={{ width: '50%', position:'relative' }}>
          
//           <img src="/images/landingpage-2.png" alt="" style={{height:'50vh',width:'100%', zIndex:'-1',position:'absolute',bottom:'0'}}/>
//           <img src="/images/landingpage-1.png" alt=""  style={{height:'90%',position:'absolute'}} />
          
//         </div>

//       </div>
//       <LandingPage_2/>
//       <LandingPage_3/>
//       <LandingPage_4/>
//       <LandingPage_5/>
//       <LandingPage_6/>
//     </>
//   )
// }

// export default LandingPage





import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../Components/Navbar';
import '../App.css';
import LandingPage_2 from '../Components/LandingPage/LandingPage_2';
import LandingPage_3 from '../Components/LandingPage/LandingPage_3';
import LandingPage_4 from '../Components/LandingPage/LandingPage_4';
import LandingPage_5 from '../Components/LandingPage/LandingPage_5';
import LandingPage_6 from '../Components/LandingPage/LandingPage_6';
import UserContext from '../Context/UserContext';
import LoginContext from '../Context/LoginContext';
import { Navigate, useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const { usercontext, setUsercontext } = useContext(UserContext);
  const {isLogin,setIsLogin} = useContext(LoginContext);
  const [showLogoutModal,setShowLogoutModal] = useState(false);
  

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      try {
        const decoded = JSON.parse(atob(token.split('.')[1]));
        console.log(decoded);
        const parsedUser = JSON.parse(user);
        setUsercontext({ name: parsedUser.name, email: parsedUser.email }); // only name & email
        setIsLogin(true);
      } catch (error) {
        console.error("Invalid token", error);
        localStorage.removeItem('token');
        setIsLogin(false);
      }
    } else {
      setIsLogin(false);
    }
  }, [setUsercontext, setIsLogin]);

  const startlegalconsultation = ()=>{
    if(isLogin){
      navigate('/home');
    }
    else{
      navigate('/auth');
    }
  }

  return (
    <>
      <Navbar />
      <div style={{ height: '90vh' }} className='d-flex flex-row'>
        <div style={{ width: '50%' }}>
          <div className='m-5'>
            <h3
              className='my-4 fs-1 fw-bold center LP-Heading'
              style={{ width: '70%', color: '#1B4B65', fontFamily:'poppins, sans-serif' }}
            >
              Elevate Your Legal Strategy Partner To Consult
            </h3>
            <p className='my-4' style={{ color: '#4F4F4F' }}>
              We are here to help you take care of your legality with the best service especially for you.
            </p>
            <div onClick={startlegalconsultation} className='btn my-4' style={{ backgroundColor:'#33A1C1', color:'white', borderRadius:'70px' }}>
              Start Legal Consultation
            </div>
          </div>
        </div>

        <div style={{ width: '50%', position: 'relative' }}>
          <img
            src="/images/landingpage-2.png"
            alt=""
            style={{ height:'50vh', width:'100%', zIndex:'-1', position:'absolute', bottom:'0' }}
          />
          <img
            src="/images/landingpage-1.png"
            alt=""
            style={{ height:'90%', position:'absolute' }}
          />
        </div>
      </div>

      <LandingPage_2 />
      <LandingPage_3 />
      <LandingPage_4 />
      <LandingPage_5 />
      <LandingPage_6 />
    </>
  );
};

export default LandingPage;
