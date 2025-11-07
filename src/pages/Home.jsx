import React, { useEffect, useState } from 'react'

function Home() {
useEffect(()=>{
    console.log('Home mounted')
    return ()=>
        console.log('Home unmounted')
}, [])

let [data, setdata] = useState(0);

  return (
    <>
    <div className='mt-24'>
      <h1 className='text-center text-3xl'>This is home page & data is {data} </h1>
    <div className="text-center mt-10">
    <button onClick={()=>
        setdata(data+1)
    } className='bg-blue-400 font-semibold text-white p-2 px-4'>Update</button>
    </div>
    </div>
    </>
  )
}

export default Home
