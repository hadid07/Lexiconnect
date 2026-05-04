import React from 'react'

const SignupBox = (props) => {
  return (
    <div className='border rounded text-center p-3 mx-2'style={{minHeight:'100%'}} >
        <img src={props.img} className='my-3' style={{width:'35%',marginRight:'auto',marginRight:'auto'}} alt="" />
        <h3 style={{fontSize:'1.5vw',color:'#62B9CB'}}>{props.h}</h3>
        <p style={{fontSize:'1.1vw'}}>{props.p}</p>
    </div>
  )
}

export default SignupBox