import React from 'react'

const LP2box = (props) => {
  return (
    <div className='border' style={{backgroundColor:`${props.bg}`,borderRadius:'10px',margin:'5px',padding:'10px'}}>
        <div style={{width:'30%',margin:'auto',textAlign:'center'}}>
        <img src={props.img} alt=""  style={{width:'40%',margin:'auto', borderRadius:''}}/>

        </div>
        <div style={{textAlign:'center'}}>
        <h5>{props.h}</h5>

        </div>

        <p>{props.p}</p>
    </div>
  )
}

export default LP2box