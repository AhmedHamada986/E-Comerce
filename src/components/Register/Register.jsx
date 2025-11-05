import React from 'react'
import Style from "./Register.module.css"
import { useFormState } from 'react-dom'
import { Formik, useFormik } from 'formik'
import * as Yup from "yup"
import DisplayProduct from '../DisplayProduct/DisplayProduct'

export default function Register() {
  function handleregister(value){

  console.log(value)
  }
 let formikRegister= useFormik(
    {
      initialValues:{
        
        name:" ",
        email:"",
        password :"",
        rePassword:"",
        phone:""
        

      }
      ,onSubmit:handleregister
    }

  )
  
  return <>
  <div className="container">
  <form  onSubmit={formikRegister.handleSubmit}>
  
  <div className='w-1/2 mx-auto py-8'>

<h2 className="my-5  italic font-bold text-green-900">Register Now :</h2>

<label htmlFor="Name"
name  ="name" value = {formikRegister.values.name}
onChange={formikRegister.handleChange}
onBlur={formikRegister.handleBlur}
className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">First name</label>
<input type="text" id="Name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="John" required />

<label htmlFor="Email"
name="email" value = {formikRegister.values.email} onChange={formikRegister.handleChange} onBlur={formikRegister.handleBlur}
className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Email</label>
<input type="emai" id="Email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="John" required />

<label htmlFor="password"
name= "password" value={formikRegister.values.name} onChange={formikRegister.onChange} onBlur={formikRegister.onBlur}
className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
<input type="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"  required />

<label htmlFor="rePassword"
name="rePassword" value ={formikRegister.values.rePassword} onChange={formikRegister.onChange} onBlur={formikRegister.onBlur}
className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Confirm Your Password</label>
<input type="password" id="rePassword" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" required />


<label htmlFor="tel" 
name="phone" value={formikRegister.values.phone} onChange={formikRegister.onChange} onBlur={formikRegister.onBlur}
className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Telephone</label>
<input type="tel" id="phone" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="+20" required />

<button type='submit' className='bg-green-400 rounded-md my-3 text-gray-200  px-5  '>Register</button>
</div>
  
 
  </form>
  </div>

 
  
  </>
}
