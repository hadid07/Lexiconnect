import React, { useContext } from 'react'
import Navbar from '../Components/Navbar'
import Sidebar from '../Components/Sidebar'
import Profile_1 from '../Components/Profile/Profile_1'
import LogoutModalContext from '../Context/LogoutModalContext'
import LogoutModal from '../Components/LogoutModal'

const Profile = () => {
    // const [showLogoutModal,setShowLogoutModal] = useState(false);
    const {showLogoutModal,setShowLogoutModal} = useContext(LogoutModalContext);
  return (
    <div>
        <div className='border' style={{width:'100%'}}>
            <Navbar/>
        </div>
        <div className='d-flex border' style={{width:'100%'}}>
            <div style={{width:'20%'}}>
                <Sidebar/>
            </div>
            <div className='p-2' style={{width:'80%'}}>
                <Profile_1/>

            </div>
  
        </div>
        <LogoutModal show={showLogoutModal} onClose={() => setShowLogoutModal(false)} />

    </div>
  )
}

export default Profile