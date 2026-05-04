import React, { useContext } from 'react'
import Navbar from '../Components/Navbar'
import Sidebar from '../Components/Sidebar'
import Contacts from '../Components/Messages/Contacts'
import Chat from '../Components/Messages/Chat'
import LogoutModalContext from '../Context/LogoutModalContext'
import LogoutModal from '../Components/LogoutModal'

const Messages = () => {
  // const [showLogoutModal,setShowLogoutModal] = useState(false);
  const {showLogoutModal,setShowLogoutModal} = useContext(LogoutModalContext);
  return (
    <div>
        <div className='border'>

        <Navbar/>
        </div>
        <div className='d-flex' style={{width:'100%'}}>
            <div style={{width:'20%'}}>
                <Sidebar/>
            </div>
            <div className='d-flex' style={{width:'80%'}}>
                <div className='border' style={{width:'40%'}}>
                <Contacts/>
                </div>
                <div className='border' style={{width:'60%'}}>
                <Chat/>
                </div>
                
            </div>

        </div>
        <LogoutModal show={showLogoutModal} onClose={() => setShowLogoutModal(false)} />
    </div>
  )
}

export default Messages