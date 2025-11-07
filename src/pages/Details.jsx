import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'


function Details() {
  let [product, setProduct] = useState({})
  let {id} = useParams()
    useEffect(()=>{
      axios.get(`https://fakestoreapi.com/products/${id}`).then((product)=>{
        setProduct(product.data)
      })
    },[id])
  return (
    <>
    <div className='mt-34 w-[700px] mx-auto '> 
    <div className='flex items-center'>
         <img className='h-56 w-[300px] object-contain' src={product.image} alt="" />
    <div className="px-7">
         <h1 className='my-2 text-xl font-semibold'>{product.title}</h1>
         <h1 className='my-2 text-neutral-600'>{product.description}</h1>
         <p>Rs {Math.floor(product.price*80)}</p>
      <div className="flex gap-4">
        <button className='border bg-black text-white py-3 px-5 mt-2 '>Purchase Now</button>
        <button className='border bg-white text-black py-3 px-5 mt-2 '>Addto Cart</button>

      </div>
    </div>

    </div>
    </div>
    </>
  )
}

export default Details
