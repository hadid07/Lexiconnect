import React, { useContext } from 'react'
import UserContext from '../../Context/UserContext'

const Profile_1 = () => {
    const {usercontext,setUsercontext} = useContext(UserContext);
  return (
    <div>
        <p className='fw-bold text-dark' style={{fontSize:'1.8vw'}} >Profile</p>
        <div className='p-2 d-flex justify-content-center' style={{width:'100%'}}>
            <div className='border rounded ms-0 d-flex flex-column align-items-center' style={{width:'40%'}}>
                <div className='mt-4' style={{width:'7em',height:'7em',borderRadius:'50%' }}>
                    <img style={{ width: '100%', height: '100%', objectFit: 'cover',borderRadius:'50%' }} src="/images/profile.jpg" alt="" />
                    
                </div>
                <div className='d-flex flex-column align-items-center pe-2 ' style={{width:'100%'}}>

                <div className='fw-bold mt-1' style={{fontSize:'1.5vw'}}>{usercontext.name}</div>
                <div className='mt-0' style={{fontSize:'1vw',color:"#78B7C8"}}>{usercontext.email}</div>
                <div className='mt-0' style={{fontSize:'1vw'}}>03075358791</div>
                <div className='btn text-light mt-2 mx-5' style={{backgroundColor:'#78B7C8',width:'80%'}}>Edit Profile</div>
                </div>

                <div className='mt-0  p-3'>
                    <h3 className='fw-bold mx-4' style={{fontSize:'1.2vw'}}>About</h3>
                    <div>
                        <p className='mx-4' style={{fontSize:'1vw'}}>
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolor veritatis perferendis magni, eos inventore possimus ad earum numquam ratione nisi est dicta quidem error ex animi repellendus officiis quae quam.
                        </p>
                    </div>

                </div>


            </div>
            <div className='border rounded mx-2 p-3' style={{width:'60%'}}>
                <h3 className='text-secondary' style={{fontSize:'1.5vw'}}>My Appointments</h3>
                <hr />
                <div className='text-center my-5'>
                    <p style={{fontSize:'1.2vw'}}>No Appointments yet</p>
                </div>

                 <h3 className='text-secondary' style={{fontSize:'1.5vw'}}>Previous Appointments</h3>
                <hr />
                <div className='text-center my-5'>
                    <p style={{fontSize:'1.2vw'}}>No previous appointments found</p>
                </div>

            </div>
        </div>

    </div>
  )
}

export default Profile_1