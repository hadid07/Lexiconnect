import React from 'react'

const Appointment_1 = () => {
  return (
    <div style={{width:'100%'}}>
        <div className='p-2 d-flex align-items-center justify-content-between' style={{width:'100%'}}>
        <p  className=' fw-bold text-dark ' style={{fontSize:'1.8vw'}}>Appointments</p>
        <p className='border border-dark py-1 mx-3 px-3 '  style={{borderRadius:'70px',fontSize:'1vw'}}>{`Active (${0})`}</p>
        </div>
        <div className='text-center'>
            <p className='my-5 text-secondary'>No Appointments yet</p>
        </div>
    </div>
  )
}

export default Appointment_1