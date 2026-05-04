import React, { useContext } from 'react'
import { Search } from 'react-bootstrap-icons'
import UserContext from '../../Context/UserContext'

const Home_1 = () => {
  const {usercontext,setUsercontext} = useContext(UserContext);
  return (
    <div style={{width:'100%',height:''}} className=''>
        <h1 className='m-3 fw-bold' style={{fontSize:'2vw',color:'#33A1C1'}}>Welcome Back {usercontext.name}</h1>
        <div>
            <div className='border  m-3' style={{borderRadius:'20px'}}>

            <div className='d-flex m-4 p-2 justify-content-between align-items-center'>
                <p className='text-secondary ' style={{fontSize:'1.5vw'}}>Popular Lawyers</p>
                <div className='d-flex border rounded align-items-center'>
                <Search size={15} className='mx-2'/>    
                <input className='p-2 border-0' type="search" name="" id="" placeholder='Law,Firm,Consultancies' />
                </div>
            
            </div>
            <div className=' text-center' style={{width:'100%'}}>
                    <p className='m-3 text-secondary' style={{margin:''}}>No Lawyers found</p>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Home_1