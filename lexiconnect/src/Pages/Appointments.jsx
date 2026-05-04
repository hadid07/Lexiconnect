import React, { useContext } from 'react'
import Navbar from '../Components/Navbar'
import Sidebar from '../Components/Sidebar'
import Appointment_1 from '../Components/Appointments/Appointment_1'
import LogoutModalContext from '../Context/LogoutModalContext'
import LogoutModal from '../Components/LogoutModal'

const Appointments = () => {
    // const [showLogoutModal,setShowLogoutModal] = useState(false);
    const {showLogoutModal,setShowLogoutModal} = useContext(LogoutModalContext);
  return (
    <div>
        <div className='border'>
            <Navbar/>
        </div>
        <div className='d-flex border' style={{width:'100%'}}>
            <div style={{width:'20%'}}>
                <Sidebar/>
            </div>
            <div className='border' style={{width:'80%'}}>
                <Appointment_1/>
            </div>

        </div>

        <LogoutModal show={showLogoutModal} onClose={() => setShowLogoutModal(false)} />
    </div>
  )
}

export default Appointments