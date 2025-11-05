import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import NotFound from './components/NotFound/NotFound'
import Product from './components/Product/Product'
import Cart from './components/Cart/Cart'
import Brands from './components/Brands/Brands'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Protected from './components/Protected/Protected'
import DisplayProduct from './components/DisplayProduct/DisplayProduct'
import ProductDetails from './components/ProductDetails/ProductDetails'
  
let client =new QueryClient();

function App() {
   let router =createBrowserRouter(
  [
    {pat:"",element:<Layout />,children:[
     {path:"",element: <Home /> }, 
     {path:"product",element:<Protected><Product /> </Protected> },
     {path:"cart",element:<Cart /> },
     {path:"brands",element:<Protected><Brands /></Protected> },
     {path:"login",element:<Login />},
     {path:"register",element:<Register />},
     {path:"*",element: <NotFound />},
     {path:"productdetails/:id",element:<ProductDetails />}

    ]} 
  ]
   )

  return  <>
    <QueryClientProvider client={client}>
    <RouterProvider router={router}/>

      </QueryClientProvider >
  
  </>
}

export default App
