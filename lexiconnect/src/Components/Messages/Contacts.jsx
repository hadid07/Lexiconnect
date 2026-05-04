import React from 'react'
import { Search, SearchHeart } from 'react-bootstrap-icons'

const Contacts = () => {
  return (
    <div>
        <p className='m-2 fw-bold text-dark ' style={{fontSize:'1.8vw'}}>Messages</p>
        <div className='border mx-4 rounded align-items-center'>
            <Search size={15} className='mx-2'/>
            <input type="search" name="" id="" className='border-0 p-2' placeholder='Search for something' />
        </div>
        <div className='text-center'>
            <p className='my-5 text-secondary'>No Contacts to show</p>
        </div>
    </div>
  )
}

export default Contacts