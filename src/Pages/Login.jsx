import React from 'react'
import './css/Home.css'
import { Link } from 'react-router-dom'
const Login = () => {
    return (
        <div>
            <div className="login-container">
                <div className="login">
                    <div className="form-data">
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" placeholder="Enter your email" />
                        <label htmlFor="password">Password:</label>
                        <input type="password" id="password" name="password" placeholder="Enter your password" />
                    </div>
                    <div className="button-container">
                    <Link to='/home'>    <button>Login</button> </Link>
                    </div>
                    <div className="button-container">
                        <Link to="/signup"><button>Sign Up</button></Link>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default Login