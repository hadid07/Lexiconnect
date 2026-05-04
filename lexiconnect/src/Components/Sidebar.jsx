// 

import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import {
  House,
  Chat,
  Calendar,
  CashStack,
  Person,
  Send,
  ArrowRight,
  ArrowRightCircleFill
} from 'react-bootstrap-icons'
import LogoutModalContext from '../Context/LogoutModalContext'

const menuItems = [
  { name: 'Home', path: '/home', icon: House },
  { name: 'Messages', path: '/messages', icon: Chat },
  { name: 'Appointments', path: '/appointments', icon: Calendar },
  { name: 'Transactions', path: '/transactions', icon: CashStack },
  { name: 'Profile', path: '/profile', icon: Person }
]

const Sidebar = () => {
  // const [showLogoutModal,setShowLogoutModal] = useState(false);
  const {showLogoutModal,setShowLogoutModal} = useContext(LogoutModalContext);
  return (
    <div className="border d-flex flex-column justify-content-between align-items-center">
      
      {/* Menu */}
      <div className="">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            style={({ isActive }) => ({
              textDecoration: 'none',
              color: isActive ? 'white' : 'black'
            })}
          >
            {({ isActive }) => (
              <div
                className="my-3 mx-3 p-2 rounded d-flex align-items-center"
                style={{
                  fontSize: '1vw',
                  backgroundColor: isActive ? '#33A1C1' : 'transparent',
                  transition: '0.2s ease'
                }}
              >
                <Icon className="mx-2" size={20} />
                {name}
              </div>
            )}
          </NavLink>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="mt-3 text-center">
        <div
          className="mx-1 rounded p-2"
          style={{ background: '#33A1C1' }}
        >
          <h5 className="text-light" style={{fontSize:'1.8vw'}}>AI Assistance</h5>
          <p className="text-light mx-1" style={{ fontSize: '1vw' }}>
            Get better recommendations with AI
          </p>
          <div className='d-flex justify-content-center align-items-center'>

          <input
            className="text-center rounded my-1 border-0"
            style={{ fontSize: '1vw' }}
            type="text"
            placeholder="Chat with AI Chatbot"
            />
            <ArrowRightCircleFill color='white'  className='mx-1' style={{fontSize:'2vw'}}/>
            </div>
        </div>

        <div
          className="btn my-3 text-light px-3 rounded"
          style={{
            borderRadius: '70px',
            backgroundColor: '#33A1C1',
            fontSize: '1vw'
          }}
          onClick={()=>setShowLogoutModal(true)}
        >
          Logout
        </div>
      </div>
    </div>
  )
}

export default Sidebar
