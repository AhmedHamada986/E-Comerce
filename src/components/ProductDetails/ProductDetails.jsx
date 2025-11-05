import React, { useEffect, useState } from 'react'
import Style from "./ProductDetails.module.css"
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function ProductDetails() {
  const [product, setProduct] = useState(null)
 let {id} = useParams()
 async function getSpecificProduct(id){
  let {data} =await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
  console.log(data.data)
  setProduct(data.data)
  
 }
 useEffect(()=>{
 
  getSpecificProduct(id) 

 },[]) 
  return <>
      
      <div className='containetr grid justify-items-center grid-cols-[1fr_2fr]'>
        
            <div className='w-1/2 '>
              <img src= {product?.imageCover} className='w-full  ' alt="" />
            </div>
        <div className=''>
          <h2>{product?.name}</h2>
          <p>{product?.title }</p> 
           
        </div>

      </div>
    
        
         
  </>
}
