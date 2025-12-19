import React from 'react'
import './css/Home.css'
import {Link} from 'react-router-dom'

const Signup = () => {
    return (
        <div>
            <div className="signup-container">
                <div className="signup">
                    <div className="data">
                        <label htmlFor="username">Username:</label>
                        <input type="text" />
                        <label htmlFor="email">Email:</label>
                        <input type="email" />
                        <label htmlFor="password">Password:</label>
                        <input type="password" />
                    </div>
                    <div className="bu">
                       <Link to='/login'> <button>Signup</button> </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Signup