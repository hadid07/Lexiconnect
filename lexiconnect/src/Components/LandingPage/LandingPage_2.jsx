import React from 'react'
import LP2box from './LP2box'

const LandingPage_2 = () => {
    return (
        <div className='d-flex flex-row' style={{ height: '', backgroundColor: '#F2F7FF' }}>
            {/* Left */}
            <div className='' style={{ width: '50%' }}>
                <div className='mx-5 my-5' style={{}}>
                    <h1 style={{ color: '#425066' }}> Trust your future &</h1>
                    <h1 className='fw-bold' style={{ color: '#78B7C8' }}>Peaceful life</h1>
                    <p style={{color:'#8B8C8C'}}>No more haggling over schedules or grappling with travel. With Lexiconnect Audio & Video Consultation, you access a roster of experienced lawyers right at your convenience. Simply select a legal expert, choose from the available time slots, and voila, you’re booked. Save time, reduce stress, and get online legal information and advice</p>
                </div>

            </div>


            {/* Right */}
            <div className=' d-flex flex-wrap m-3' style={{ width: '50%' }}>
                <div style={{width:'48%'}}>
                    <LP2box  bg='#E6F9FF' img='/images/LP2Box1.png' h='Immigration' p='All your visa applications, green cards and citizenship handle with care.'/>
                </div>
                <div style={{width:'48%'}}>
                    <LP2box  bg='#FEF2E9' img='images/LP2Box2.png' h='Property' p='All kind of family issues and issues related to property incluing private and commercial sectors.'/>
                </div>
                <div style={{width:'48%'}}>
                    <LP2box  bg='#FFEBE6' img='images/LP2Box3.png' h='Matrimonial' p='Get the best solutions and guidance realted to matrimonial isses and child custody with professionals.'/>
                </div>
                <div style={{width:'48%'}}> 
                    <LP2box  bg='#EAF3FE' img='images/LP2Box4.png' h='Personal' p="Can legal guidance on all personal issues like rights and wills with confidentiality."/>
                </div>
               
            </div>

        </div>
    )
}

export default LandingPage_2