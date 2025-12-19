import React from 'react'
import image1 from '../assets/image2.png'
import { Link } from 'react-router-dom'
const Header = () => {
  return (
    <div>
      <header className=" h-30 bg-linear-to-t from-sky-500 to-indigo-500 font-mono flex justify-around">
        <div >
          <img src={image1} className="w-40 h-40 object-contain pb-3 rounded-full "></img>
          <h1></h1>
        </div>
        <ul className="py-8 flex justify-center items-center gap-x-20 text-black ">
          <Link to="/tt"><li className=" hover:text-cyan-400 cursor-pointer transition duration-700 hover:scale-200">Train-Tickets</li> </Link>
          <Link to="/tr"><li className=" hover:text-cyan-400 cursor-pointer transition duration-700 hover:scale-200">Train-Route</li></Link>
          <Link to="/ft"><li className=" hover:text-cyan-400 cursor-pointer transition duration-700 hover:scale-200">FoodonTrain</li></Link>
          <Link to="/ts"><li className=" hover:text-cyan-400 cursor-pointer transition duration-700 hover:scale-200">Train-Status</li></Link>
          <Link to="/ps"><li className=" hover:text-cyan-400 cursor-pointer transition duration-700 hover:scale-200">PNR-Status</li></Link>
          <Link to="/ad"><li className=" hover:text-cyan-400 cursor-pointer transition duration-700 hover:scale-200">Arrival-Departure</li></Link>
          <Link to="/dashboard"><li className=" hover:text-cyan-400 cursor-pointer transition duration-700 hover:scale-200">Dashboard</li></Link>

        </ul>
        <ul className=' flex items-center'>
          <Link to="/login">  <li className='text-black hover:text-cyan-400 cursor-pointer transition duration-700 hover:scale-200 '> Logout</li></Link>
        </ul>
      </header>
    </div>
  )
}
export default Header