import React from 'react'

const LP4box = (props) => {
  return (
    <div className='border p-3' style={{width:''}}>
        <img className='m-1' style={{width:'10%'}} src={props.img} alt="" />
        <h6 className='m-1'>{props.h}</h6>
        <p className='m-1 fs-9'>{props.p}</p>

    </div>
  )
}

export default LP4box