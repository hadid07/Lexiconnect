import React, { useContext, useState } from 'react'
import Navbar from '../Components/Navbar'
import Sidebar from '../Components/Sidebar'
import Home_1 from '../Components/Home/Home_1'
import LogoutModal from '../Components/LogoutModal'
import LogoutModalContext from '../Context/LogoutModalContext'

const Home = () => {
  // const [showLogoutModal,setShowLogoutModal] = useState(false);
  const {showLogoutModal,setShowLogoutModal} = useContext(LogoutModalContext);
  return (
    <div>
      <div className='border'>
        
        <Navbar/>
      </div>
        <div className='mt-0 border d-flex'>
           <div className='' style={{width:'20%'}}>
            <Sidebar/>
           </div>
           <div className='' style={{width:'80%'}}>
            <Home_1/>
           </div>
    
        </div>

         <LogoutModal show={showLogoutModal} onClose={() => setShowLogoutModal(false)} />

       
    </div>
  )
}

export default Home