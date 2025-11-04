
import React, { useContext } from 'react'
import Navigation from './Navigation'
import CatageroyPannel from './CatageroyPannel'
import { myContext } from '../../../App'
import MobileNav from './MobileNav'
const index = () => {
  const context = useContext(myContext)
  return (
    <div>
      <Navigation/>
      {
        context?.windowWidth < 992 &&
      <MobileNav/>


      }
     {/* <CatageroyPannel/>  */}
        
        </div>
  )
}

export default index
