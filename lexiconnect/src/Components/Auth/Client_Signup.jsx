// import React, { useContext } from 'react'
// import AuthContext from '../../Context/Authswitching'

// const Client_Signup = () => {
//     const {authswitch,setAuthswitch} = useContext(AuthContext);

//   return (
//     <div className='text-center' style={{width:'100%'}}>
//         <h3 className='mt-3 fw-bold' style={{color:'#62B9CB'}}>Welcome to the Client Portal</h3>
//         <p style={{fontSize:'1vw'}} >Let’s get to know you a bit. Just the essentials to build better relation with you.</p>

//         <form action="" method="post" className='mt-2 '>
//             <input style={{width:'70%',borderRadius:'70px' }} className=' py-2 mt-3 text-center border' type="text" placeholder='Enter your Name' />
//             <input style={{width:'70%',borderRadius:'70px' }} className=' py-2 mt-3 text-center border' type="email" name="" id="" placeholder='Enter your Email' />
//             <input style={{width:'70%',borderRadius:'70px' }} className=' py-2 mt-3 text-center border' type="password" name="" id="" placeholder='Enter your Password' />
//             <input style={{width:'70%',borderRadius:'70px' }} className=' py-2 mt-3 text-center border' type="password" name="" id="" placeholder='Confirm Password' /> <br />
//             <button className='mt-3 p-2 text-light border' style={{backgroundColor:'#62B9CB',borderRadius:'70px',textAlign:'center',width:'70%'}}  type="submit">Signup</button>
//         </form>
//         <div className='d-flex m-auto mt-2' style={{width:'60%'}}>
//             <div style={{width:'33%'}}> <hr /> </div>
//             <div className='mx-2' style={{width:'33%'}}>Or login with</div>
//             <div style={{width:'33%'}}> <hr /> </div>
//         </div>
//         <div className='d-flex justify-content-center'>
//             <div>
//                 <img className='mx-2' style={{width:'1.8vw',cursor:'pointer'}} src="/images/facebook.png" alt="" />
//             </div>
//             <div>
//                 <img className='mx-2' style={{width:'1.8vw',cursor:'pointer'}} src="/images/google.png" alt="" />
//             </div>

//         </div>
//         <p>Already have an account? <span onClick={()=>setAuthswitch('login')} style={{color:'#62B9CB',fontWeight:'bold',cursor:'pointer'}} >Login</span></p>

//     </div>
//   )
// }

// export default Client_Signup






import React, { useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../Context/Authswitching';

const Client_Signup = () => {
    const { authswitch, setAuthswitch } = useContext(AuthContext);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    // Handle input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check password match
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            const res = await axios.post('http://localhost:8080/auth/signup', {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });

            console.log(res.data);
            alert("Signup successful!");
            setAuthswitch('login'); // redirect to login after signup
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Signup failed");
        }
    };

    return (
        <div className='text-center' style={{ width: '100%' }}>
            <h3 className='mt-3 fw-bold' style={{ color: '#62B9CB' }}>Welcome to the Client Portal</h3>
            <p style={{ fontSize: '1vw' }}>Let’s get to know you a bit. Just the essentials to build better relation with you.</p>

            <form onSubmit={handleSubmit} className='mt-2'>
                <input
                    style={{ width: '70%', borderRadius: '70px' }}
                    className='py-2 mt-3 text-center border'
                    type="text"
                    name="name"
                    placeholder='Enter your Name'
                    value={formData.name}
                    onChange={handleChange}
                />
                <input
                    style={{ width: '70%', borderRadius: '70px' }}
                    className='py-2 mt-3 text-center border'
                    type="email"
                    name="email"
                    placeholder='Enter your Email'
                    value={formData.email}
                    onChange={handleChange}
                />
                <input
                    style={{ width: '70%', borderRadius: '70px' }}
                    className='py-2 mt-3 text-center border'
                    type="password"
                    name="password"
                    placeholder='Enter your Password'
                    value={formData.password}
                    onChange={handleChange}
                />
                <input
                    style={{ width: '70%', borderRadius: '70px' }}
                    className='py-2 mt-3 text-center border'
                    type="password"
                    name="confirmPassword"
                    placeholder='Confirm Password'
                    value={formData.confirmPassword}
                    onChange={handleChange}
                /> <br />
                <button
                    className='mt-3 p-2 text-light border'
                    style={{ backgroundColor: '#62B9CB', borderRadius: '70px', textAlign: 'center', width: '70%' }}
                    type="submit"
                >
                    Signup
                </button>
            </form>

            <div className='d-flex m-auto mt-2' style={{ width: '60%' }}>
                <div style={{ width: '33%' }}> <hr /> </div>
                <div className='mx-2' style={{ width: '33%' }}>Or login with</div>
                <div style={{ width: '33%' }}> <hr /> </div>
            </div>
            <div className='d-flex justify-content-center'>
                <div>
                    <img className='mx-2' style={{ width: '1.8vw', cursor: 'pointer' }} src="/images/facebook.png" alt="" />
                </div>
                <div>
                    <img className='mx-2' style={{ width: '1.8vw', cursor: 'pointer' }} src="/images/google.png" alt="" />
                </div>
            </div>
            <p>Already have an account? <span onClick={() => setAuthswitch('login')} style={{ color: '#62B9CB', fontWeight: 'bold', cursor: 'pointer' }}>Login</span></p>
        </div>
    )
}

export default Client_Signup;
