import React from 'react'
import LP4box from './LP4box'

const LandingPage_4 = () => {
  return (
    <div className='p-5 mx-5 '>
        <h2 style={{lineHeight:'1.5', color:'#425066'}} className='text-center'>Experience a smarter <br /> 
        <strong style={{color:'#33A1C1'}}>legal solution platform in your hand</strong>
        </h2>
        <div className=' d-flex flex-wrap justify-content-center mx-3 mb-5 mt-5 '>
            <div className='' style={{width:'32%'}}>
                <LP4box img='/images/LP4_1.png' h='Immigration assistance' p='Get your complete immigrartion assistance with our experts' />
            </div>
            <div className='' style={{width:'32%'}}>
                <LP4box img='/images/LP4_2.png' h='Immigration assistance' p='Get your complete immigrartion assistance with our experts' />
            </div>
            <div className='' style={{width:'32%'}}>
                <LP4box img='/images/LP4_3.png' h='Immigration assistance' p='Get your complete immigrartion assistance with our experts' />
            </div>
            <div className='' style={{width:'32%'}}>
                <LP4box img='/images/LP4_4.png' h='Immigration assistance' p='Get your complete immigrartion assistance with our experts' />
            </div>
            <div className='' style={{width:'32%'}}>
                <LP4box img='/images/LP4_5.png' h='Immigration assistance' p='Get your complete immigrartion assistance with our experts' />
            </div>
            <div className='' style={{width:'32%'}}>
                <LP4box img='/images/LP4_6.png' h='Immigration assistance' p='Get your complete immigrartion assistance with our experts' />
            </div>

        </div>
        <div className='text-center'>
            <div className='btn px-5 text-light'  style={{borderRadius:'70px',backgroundColor:'#33A1C1'}}>Talk to Lawyer</div>
        </div>
    </div>
  )
}

export default LandingPage_4