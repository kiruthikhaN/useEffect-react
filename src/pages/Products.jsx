import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from '../components/Card'

function Products() {
    let [products, setProducts] = useState([])
useEffect(()=>{
       axios.get('https://fakestoreapi.com/products').then((products)=>{
       setProducts(products.data)
       //console.log(products)
})
}, [])

  return (
    <>
    <div className=''>
    <div className="flex mt-24 gap-4 flex-wrap justify-center">

        {products.length>0 ? products.map(product=> <Card img={product.image} desc={product.description} title={product.title} price={product.price} key={product.id} id={product.id} />) :"Loading..." }
    </div>
    </div>
    </>
  )
}

export default Products
