import React, { useContext } from 'react'
import SignupBox from './SignupBox'
import AuthContext from '../../Context/Authswitching'

const Signup_1 = () => {
    const{authswitch,setAuthswitch} = useContext(AuthContext);
  return (
    <div className='text-center' style={{width:'100%'}}>
        <h4 className='mt-5 mx-auto' style={{color:'#62B9CB'}}>What kind of account do you want to create?</h4>
        <p>This is an important decision, choose wisely</p>
        <div className='d-flex justify-content-center'>
            <div onClick={()=>setAuthswitch('clientsignup')} className='cursor-pointer' style={{width:'45%',cursor:'pointer'}}>
                <SignupBox img='/images/Signup_client.png' h='Client Account' p='Solve your legal issues by getting the expert help you deserve on LexiConnect.'/>
            </div>
            <div className='cursor-pointer' style={{width:'45%',cursor:'pointer'}}>
                <SignupBox img='/images/Signup_lawyer.png' h='Lawyer Account' p='Join us as a lawyer to revolutionise accessibility and affordability in the world of legal services. '/>

            </div>
        </div>
        <p className='mt-3'>Already have an account? <span className='cursor-pointer' style={{color:'#62B9CB',fontWeight:'bold',cursor:'pointer'}} onClick={()=>setAuthswitch('login')}>Login</span></p>
    </div>
    
  )
}

export default Signup_1