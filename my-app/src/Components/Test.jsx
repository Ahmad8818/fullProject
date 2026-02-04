import React, { useContext, useEffect, useState } from 'react'
import { myContext } from '../App'

const Test = () => {
    const context = useContext(myContext)
    const [test , setTest] = useState([])
    useEffect(() => {
    // Only update if context.userData and order_history actually exist
    if (context.userData?.order_history) {
        setTest(context.userData.order_history);
    }
}, [context.userData]);
  return (
    <div className='w-full h-52 bg-gray-300 flex items-center justify-center'>
        {test.length}
        </div>
  )
}

export default Test