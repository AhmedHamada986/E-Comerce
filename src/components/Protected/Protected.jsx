import React from 'react'
import Style from "./Protected.module.css"
import { Navigate } from 'react-router-dom'

export default function Protected({child}) {

  if(localStorage.getItem("token")){

    return child
  }
  else{
    return <>
    <Navigate to={"/login"}/>
    </>
  }
 
}
