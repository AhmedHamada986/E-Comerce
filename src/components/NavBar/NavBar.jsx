  import React from 'react'
import Style from "./NavBar.module.css"
import { Link } from 'react-router-dom' 
import logo from "../../assets/2.png"
export default function NavBar() {
  return <>
  <nav className='bg-slate-100 '>
   <div className="container flex items-center justify-between">
  <div className="flex items-center">
  <Link to="">
    <img src={logo} alt="logo image " className='w-24' />
   </Link>
   <ul className='flex gap-4 mx-5 text-gray-600' >
    <li><Link >Home</Link></li>
    <li><Link to="cart">Cart</Link></li>
    <li><Link to="product">Products</Link></li>
    <li><Link to="brands">Brands</Link></li>
   </ul>
  </div>
   <ul className='flex gap-4 mx-2 text-gray-700'>
   <li><Link><i className='fab fa-facebook text-blue-600'></i></Link></li> 
   <li><Link><i className='fab fa-twitter text-blue-600'></i></Link></li> 
   <li><Link><i className='fab fa-github text-black-600'></i></Link></li> 
   <li><Link><i className="fa-brands fa-instagram text-red-300"></i></Link></li> 
   <li><Link><i className="fa-brands fa-linkedin text-blue-400"></i></Link></li> 
   
    <li><Link to="login">Login</Link></li>
    <li><Link to="register">Register</Link></li>
     <li><span>Logout</span></li>
   </ul>
   </div>
  </nav>
  </>
}
 