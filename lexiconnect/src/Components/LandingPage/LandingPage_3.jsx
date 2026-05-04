import React from 'react'

const LandingPage_3 = () => {
  return (
    <div className='d-flex ' style={{backgroundColor:'#094B72'}}>
        <div className='mx-5 my-5' style={{flexGrow:'1'}}>
             <p className='text-light fs-2'>Our <strong className='' style={{color:'#33A1C1'}}>Achievements</strong></p>
             <p className='my-3 ' style={{color:'white'}}>See how far we’ve come!</p>
        </div>
        <div className='px-5 py-3 d-flex jusify-content-between' style={{flexGrow:'1'}}>
            <div className='m-5 '>
            <h1 className='text-light fw-bold'>70+</h1>
            <p style={{textAlign:'center', color:'#33A1C1'}}>Cities <br/>Covered</p>
            </div>
            <div className='m-5 '>
            <h1 className='text-light fw-bold'>20K+</h1>
            <p style={{textAlign:'center', color:'#33A1C1'}}>Cases <br />Solved</p>
            </div>
            <div className='m-5 '>
            <h1 className='text-light fw-bold'>150+</h1>
            <p style={{textAlign:'center', color:'#33A1C1'}}>Active <br/>Lawyers</p>
            </div>
            

        </div>



    </div>
  )
}

export default LandingPage_3