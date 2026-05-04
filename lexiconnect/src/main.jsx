import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import { AuthProvider } from './Context/Authswitching.jsx'
import { BrowserRouter } from 'react-router-dom'
import { LoginProvider } from './Context/LoginContext.jsx'
import { UserContextProvider } from './Context/UserContext.jsx'
import { LogoutModalProvider } from './Context/LogoutModalContext.jsx'


createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <AuthProvider>
        <LoginProvider>
            <UserContextProvider>
                <LogoutModalProvider>
    <App />
                </LogoutModalProvider>
            </UserContextProvider>
        </LoginProvider>
    </AuthProvider>
    </BrowserRouter>
)
