import React, { useContext } from 'react'
import Navbar from '../Components/Navbar'
import Sidebar from '../Components/Sidebar'
import Transactions_1 from '../Components/Transactions/Transactions_1'
import LogoutModalContext from '../Context/LogoutModalContext'
import LogoutModal from '../Components/LogoutModal'

const Transactions = () => {
    // const [showLogoutModal,setShowLogoutModal] = useState(false);
    const {showLogoutModal,setShowLogoutModal} = useContext(LogoutModalContext);
  return (
    <div>
        <div className='border' style={{width:'100%'}}>
            <Navbar/>
        </div>
        <div className='d-flex' style={{width:'100%'}}>
            <div style={{width:'20%'}}>
                <Sidebar/>
            </div>
            <div className='p-2' style={{width:'80%'}}>
                <Transactions_1/>
            </div>

        </div>
        <LogoutModal show={showLogoutModal} onClose={() => setShowLogoutModal(false)} />
    </div>
  )
}

export default Transactions