import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import Login from '../Components/Auth/Login'
import AuthContext from '../Context/Authswitching'
import Signup_1 from '../Components/Auth/Signup_1'
import Client_Signup from '../Components/Auth/Client_Signup'
import LogoutModalContext from '../Context/LogoutModalContext'
import LogoutModal from '../Components/LogoutModal'

const Authentication = () => {
  const {authswitch,setAuthswitch} = useContext(AuthContext);
  // const [showLogoutModal,setShowLogoutModal] = useState(false);
  const {showLogoutModal,setShowLogoutModal} = useContext(LogoutModalContext);
  return (
    <div className='d-flex flex-row  justify-content-between m-auto border shadow rounded m-5' style={{width:'80vw'}} >
        <div style={{width:'50vw'}}>
            <div className='d-flex justify-content-between align-items-center ' >
                <img src="/images/logo.png" alt=""  style={{width:'20vw'}}/>
                <Link to={'/'}>
                <div className='btn text-white' style={{backgroundColor:'#33A1C1',fontSize:'1.2vw',borderRadius:'70px'}}>Back to Website</div>
                </Link>

               
            </div>
            {
              authswitch==='login' ? <Login/> : authswitch==='signup' ? <Signup_1/> : authswitch==='clientsignup' ? <Client_Signup/> : null            }
           

        </div>
        <div className='px-3' style={{width:'50vw',textAlign:'start'}}>
            <img src="/images/Auth.png" alt=""  style={{ backgroundRepeat:'no-repeat',margin:'auto', backgroundSize:'cover', height:'100vh'
          }} />
            
        </div>
        <LogoutModal show={showLogoutModal} onClose={() => setShowLogoutModal(false)} />

    </div>
  )
}

export default Authentication