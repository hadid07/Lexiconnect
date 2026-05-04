import React from 'react'

const LandingPage_5 = () => {
  return (
    <div className='border' style={{
    backgroundImage: "url('/images/LP5_1.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat:'no-repeat',
    // height:'50vh',
    width: "100%",
  }}>
        <h1 className='text-center my-3 ' style={{color:'#425066'}}>Why Choose us</h1>

        <div className='d-flex flex-row justify-content-center align-items-center'>
          <div className='mx-5'>
            <div className=''>
              <h5 className='text-end'>Economic</h5>
              <p className='text-end'>We can find best legal solution for your problem</p>
            </div>
            <div>
              <h5 className='text-end'>Professional</h5>
              <p className='text-end'>Get the best advice from our professional lawyers</p>
            </div>
            <div>
              <h5 className='text-end'>Security</h5>
              <p className='text-end'>Lexiconnect provides you best Security</p>
            </div>
          </div>
          <div>
            <img src="/images/LP5_2.png" alt="" />
          </div>
          <div>
           <div className='mx-5'>
            <div className=''>
              <h5 className='text-start'>Time</h5>
              <p>Get quick responses from professional lawyers </p>
            </div>
            <div>
              <h5 className='text-start'>24*7</h5>
              <p>Lexiconnect allows you to get legal assistance 24*7</p>
            </div>
            <div>
              <h5 className='text-start'>User satisfaction</h5>
              <p>Over thousands of satisfied lexiconnect users </p>
            </div>
          </div>
          </div>
        </div>
    </div>
  )
}

export default LandingPage_5