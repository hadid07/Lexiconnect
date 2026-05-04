
// import React, { useState, useContext } from 'react';
// import axios from 'axios';
// import AuthContext from '../../Context/Authswitching';
// import {useNavigate} from 'react-router-dom';
// import LoginContext from '../../Context/LoginContext';
// import UserContext from '../../Context/UserContext';

// const Login = () => {
//     const navigate = useNavigate();

//     const { authswitch, setAuthswitch } = useContext(AuthContext);
//     const {isLogin,setIsLogin} = useContext(LoginContext);
//     const {usercontext, setUsercontext} = useContext(UserContext);



//     // Form state
//     const [formData, setFormData] = useState({
//         email: '',
//         password: ''
//     });

//     // Handle input changes
//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     // Handle form submit
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const res = await axios.post('http://localhost:8080/auth/login', {
//                 email: formData.email,
//                 password: formData.password
//             });

//             // console.log(res.data);
//             // alert("Login successful!");
//             localStorage.setItem('token', res.data.token);
//             localStorage.setItem('user',res.data.user);
//             const decoded = JSON.parse(atob(token.split('.')[1]));
            
//             setIsLogin(true);
//             navigate('/home');
            


//         } catch (error) {
//             console.error(error);
//             alert(error.response?.data?.message || "Login failed");
//         }
//     };

//     const goSignup = () => setAuthswitch('signup');

//     return (
//         <div className='mt-5 text-center'>
//             <h2 style={{ color: '#33A1C1' }}>Welcome to Lexiconnect</h2>
//             <p>Please enter Email and Password</p>
//             <form onSubmit={handleSubmit} className='mx-5'>
//                 <div className='mb-3'>
//                     <input
//                         className='p-2 border text-center'
//                         style={{ width: '80%', borderRadius: '70px' }}
//                         type="text"
//                         name="email"
//                         placeholder='Enter Your Email'
//                         value={formData.email}
//                         onChange={handleChange}
//                     />
//                 </div>
//                 <div className='mb-5'>
//                     <input
//                         className='p-2 border text-center'
//                         style={{ width: '80%', borderRadius: '70px' }}
//                         type="password"
//                         name="password"
//                         placeholder='Enter Your Password'
//                         value={formData.password}
//                         onChange={handleChange}
//                     />
//                 </div>

//                 <button
//                     type="submit"
//                     className='btn mx-5 text-light'
//                     style={{ backgroundColor: '#33A1C1', fontSize: '1.2vw', width: '80%', borderRadius: '70px' }}
//                 >
//                     Login
//                 </button>
//             </form>

//             <div className='d-flex mx-auto my-3' style={{ width: '80%' }}>
//                 <div style={{ width: '33%' }}> <hr /> </div>
//                 <div style={{ width: '33%' }}>or login with</div>
//                 <div style={{ width: '33%' }}> <hr /> </div>
//             </div>

//             <div className='d-flex align-items-center justify-content-center mx-auto' style={{ width: '80%' }}>
//                 <img src="/images/facebook.png" alt="" className='mx-2' style={{ width: '7%', cursor: 'pointer' }} />
//                 <img src="/images/google.png" alt="" className='mx-2' style={{ width: '7%', cursor: 'pointer' }} />
//             </div>

//             <div>
//                 <p className='my-3'>
//                     Don't have an account?{' '}
//                     <span className='fw-bold' style={{ color: '#33A1C1', cursor: 'pointer' }} onClick={goSignup}>
//                         Signup
//                     </span>
//                 </p>
//             </div>
//         </div>
//     )
// }

// export default Login;



import React, { useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../Context/Authswitching';
import { useNavigate } from 'react-router-dom';
import LoginContext from '../../Context/LoginContext';
import UserContext from '../../Context/UserContext';

const Login = () => {
    const navigate = useNavigate();

    const { authswitch, setAuthswitch } = useContext(AuthContext);
    const { setIsLogin } = useContext(LoginContext);
    const { setUsercontext } = useContext(UserContext);

    // Form state
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    // Handle input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:8080/auth/login', {
                email: formData.email,
                password: formData.password
            });

            // Save token and user in localStorage
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            // Set context values
            setUsercontext(res.data.user);
            setIsLogin(true);

            // Navigate to home
            navigate('/home');
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Login failed");
        }
    };

    const goSignup = () => setAuthswitch('signup');

    return (
        <div className='mt-5 text-center'>
            <h2 style={{ color: '#33A1C1' }}>Welcome to Lexiconnect</h2>
            <p>Please enter Email and Password</p>
            <form onSubmit={handleSubmit} className='mx-5'>
                <div className='mb-3'>
                    <input
                        className='p-2 border text-center'
                        style={{ width: '80%', borderRadius: '70px' }}
                        type="text"
                        name="email"
                        placeholder='Enter Your Email'
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>
                <div className='mb-5'>
                    <input
                        className='p-2 border text-center'
                        style={{ width: '80%', borderRadius: '70px' }}
                        type="password"
                        name="password"
                        placeholder='Enter Your Password'
                        value={formData.password}
                        onChange={handleChange}
                    />
                </div>

                <button
                    type="submit"
                    className='btn mx-5 text-light'
                    style={{ backgroundColor: '#33A1C1', fontSize: '1.2vw', width: '80%', borderRadius: '70px' }}
                >
                    Login
                </button>
            </form>

            <div className='d-flex mx-auto my-3' style={{ width: '80%' }}>
                <div style={{ width: '33%' }}> <hr /> </div>
                <div style={{ width: '33%' }}>or login with</div>
                <div style={{ width: '33%' }}> <hr /> </div>
            </div>

            <div className='d-flex align-items-center justify-content-center mx-auto' style={{ width: '80%' }}>
                <img src="/images/facebook.png" alt="" className='mx-2' style={{ width: '7%', cursor: 'pointer' }} />
                <img src="/images/google.png" alt="" className='mx-2' style={{ width: '7%', cursor: 'pointer' }} />
            </div>

            <div>
                <p className='my-3'>
                    Don't have an account?{' '}
                    <span className='fw-bold' style={{ color: '#33A1C1', cursor: 'pointer' }} onClick={goSignup}>
                        Signup
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Login;
