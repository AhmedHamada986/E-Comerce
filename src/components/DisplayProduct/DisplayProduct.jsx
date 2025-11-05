import { Query, useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { data, Link } from 'react-router-dom'

export default function   DisplayProduct() {
   const [products, setproducts] = useState(null)
 async function getProduct(){

    let res=await axios.get("https://ecommerce.routemisr.com/api/v1/products")

    setproducts(res.data.data)
  }
  useEffect(()=>{
    getProduct()
  },[])
return<>
<div className="container">
<div className='grid lg:grid-col-8 md:grid-cols-6 sm:grid-col-2  gap-2'>
{
  products?.map((product)=>
    <div className='shadow-md group p-2 relative overflow-hidden  cursor-pointer   '  key={product._id}>
    <Link  to={`/productdetails/${product._id}`}>
    
    <img className='w-full ' src={product.imageCover} alt="" />
      <h2 className='text-green-500 '>{product.category.name}</h2>
      <h2>{product.title.split(" ",2).join(" ")}</h2>
      <div className='flex justify-between'>
        {product.priceAfterDiscount?  <div className='text-sm p-2'>
          <span className='text-red-400 line-through p-3'>{product.priceAfterDiscount} EGP</span>
         <span>{product.price} EGP</span>
         
         </div>:<span>{product.price} EGP</span>}
       
          <span>{product.ratingsAverage } <i className='fas fa-star text-yellow-300'> </i> </span>
          {product.priceAfterDiscount?<span className='bg-red-500 rounded rounded-b absolute  top-0 start-0'>sale</span>:null}
          
      </div>    
    </Link>
      <button className='border border-solid rounded-md w-full p-1 m-1 bg-green-400 hover:bg-gray-500 hover:text-white transition-all 
       duration-500 translate-y-[300%] group-hover:translate-y-0 
      
      '>Add To Cart</button>
    </div>
   
  )
}

</div>
</div>


</>
}
