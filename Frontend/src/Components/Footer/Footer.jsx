import React, {forwardRef, useContext} from 'react'
import { LiaShippingFastSolid } from "react-icons/lia";
import { PiKeyReturn } from "react-icons/pi";
import { CiGift } from "react-icons/ci";
import { BiSupport } from "react-icons/bi";
import { BsWallet2 } from "react-icons/bs";
import { Link } from 'react-router-dom';
import { IoChatboxOutline } from "react-icons/io5";
import  Button  from '@mui/material/Button';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { FaFacebookF } from "react-icons/fa";
import { RiYoutubeLine } from "react-icons/ri";
import { FaInstagram  } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import cartblue from '../../assets/footerImg/cart-blue-1.png'
import Drawer from '@mui/material/Drawer';
import { IoClose } from "react-icons/io5";
import { myContext } from '../../App';
import CartPannel from '../CaartPannel/CartPannel';
import { Dialog, DialogContent, Slide } from '@mui/material';
import ProductZoom from '../ProductZoom';
import ProductContent from '../../Pages/ProductDetail/ProductContent';

const images = import.meta.glob('../../assets/footerImg/*.{png,jpg,jpeg,svg}', { eager: true });
const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});
const imageArray = Object.values(images);
const Footer = () => {
   const context = useContext(myContext)
  const currentYear = new Date().getFullYear();
//   return (
//     <>
//     <footer className='!py-14 !pt-20 bg-[#fafafa] !pb-3 '>
//       <div className="container ">
//       <div className="flex items-center justify-center gap-2 !pb-17 ">
//         <div className="col flex items-center justify-center flex-col group w-[15%] gap-3 ">
//            <LiaShippingFastSolid className='text-[50px] text-[black] transition-all duration-300
//              group-hover:text-[#ff5252] group-hover:-translate-y-2 '/>
//           <h3 className=' text-[16px] font-[600] mt-3 text-[#000000e0] '>Free Shipping</h3>
//           <p className='text-[12px] font-[500] '>For all Orders Over $100</p>
//         </div>
//         <div className="col flex items-center justify-center flex-col group w-[15%] gap-3 ">
//            <PiKeyReturn className='text-[50px] text-[black] transition-all duration-300
//              group-hover:text-[#ff5252] group-hover:-translate-y-2 '/>
//           <h3 className=' text-[16px] font-[600] mt-3 text-[#000000e0] '>30 Days Returns</h3>
//           <p className='text-[12px] font-[500] '>For an Exchange Product</p>
//         </div>
//         <div className="col flex items-center justify-center flex-col group w-[15%] gap-3 ">
//            <BsWallet2 className='text-[50px] text-[black] transition-all duration-300
//              group-hover:text-[#ff5252] group-hover:-translate-y-2 '/>
//           <h3 className=' text-[16px] font-[600] mt-3 text-[#000000e0] '>Secured Payment</h3>
//           <p className='text-[12px] font-[500] '>Payment Cards Accepted</p>
//         </div>
//         <div className="col flex items-center justify-center flex-col group w-[15%] gap-3 ">
//            <CiGift className='text-[50px] text-[black] transition-all duration-300
//              group-hover:text-[#ff5252] group-hover:-translate-y-2 '/>
//           <h3 className=' text-[16px] font-[600] mt-3 text-[#000000e0] '>Special Gifts</h3>
//           <p className='text-[12px] font-[500] '>Our First Product Order</p>
//         </div>
//         <div className="col flex items-center justify-center flex-col group w-[15%] gap-3 ">
//            <BiSupport className='text-[50px] text-[black] transition-all duration-300
//              group-hover:text-[#ff5252] group-hover:-translate-y-2 '/>
//           <h3 className=' text-[16px] font-[600] mt-3 text-[#000000e0] '>Support 24/7</h3>
//           <p className='text-[12px] font-[500] '>Contact us Anytime</p>
//         </div>
//       </div>
//       <hr className=' text-[#808080b4]' />

//       <div className="footer flex  !py-8 ">
//         <div className="part1 w-[25%] border-r border-[rgba(0,0,0,0.2)] ">
//           <h2 className='text-[18px] font-[600] !mb-4 link transition cursor-pointer  text-[#000000be]'>Contact us</h2>
//           <p className='text-[14px] font-[400] !pb-4  '>
//             Classyshop - Mega Super Store <br />
//               507-Union Trade Centre France</p>
//          <Link className='link ' to='mailto:someone@example.com'>someone@example.com</Link>
//           <span className=' text-[25px] font-[600] block w-full !mt-3 text-[#ff5252] !mb-3 '>(+92) 9876-543-210</span>
//             <div className="flex items-center  ">
//                 <IoChatboxOutline className='text-[40px]  font-[600]  text-[#ff5252] ' />
//                 <span className='text-[20px] font-[600] !pl-3 text-[#000000be]  '>
//                   Online Chat <br />
//                    Get Expert Help
//                 </span>
//             </div>

//          </div>
//             <div className="part2 flex  w-[40%] !pl-8 ">
//               <div className="p2Col1 w-[50%]">
//                 <h2 className='text-[18px] font-[600] !mb-4 link transition cursor-pointer text-[#000000c5] '>Products</h2>
              
//                 <ul className='list'>
//                    <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>Prize drop</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>New products</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>Best sales</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>Contact us</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>Site map</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>Stores</Link>
//                     </li>
//                 </ul>
//               </div>
//               <div className="p2Col2 w-[50%]">
//                 <h2 className='text-[18px] font-[600] !mb-4 link transition cursor-pointer text-[#000000c5] '>
//                   Our company</h2>
//                {/* <Link className='link ' to='mailto:someone@example.com'>someone@example.com</Link> */}
//                 <ul className='list'>
//                    <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>Delivery</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>Legal Notice</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>Term and Conditions of use</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>About us</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link className='link'>Squre Payment</Link>
//                     </li>
//                     <li className='list-none text-[15px] w-full !mb-2 '>
//                      <Link to='/login' className='link'>Login </Link>
//                     </li>
//                 </ul>
//               </div>
//          </div>

//           <div className="part2 flex flex-col w-[35%] !pl-8 ">
             
//                 <h2 className='text-[18px] font-[600] !mb-4 link transition cursor-pointer text-[#000000c5] '>Subscribe to newsletter</h2>
//               <p className='text-[13px]'>Subscribe to our latest newsletter to get news about special discounts.</p>
//                 <form className='!mt-5'>
//                   <input type="email"   className='w-full h-[45px] border outline-none !pl-4 !pr-4
//                    rounded-sm focus:border-[#000000ec] focus:border-2  ' 
//                   placeholder=' Your Email Adress ' />
//                   <Button className='btn-org'>SUBSCRIBE </Button>
//                   <FormControlLabel control={<Checkbox  />} label="I agree to the terms and conditions and the privacy policy
// " />
//                 </form>
//          </div>
//       </div>
      
//       </div>
//     </footer>
//     <div className="bottomStirp border-t border-[rgba(0,0,0,0.2)] !py-3 bg-white ">
//   <div className="container flex items-center justify-between ">
//   <ul className='flex items-center  gap-3'>
//     <li className='list-none  '>
//       <Link to='/' target='_blank'
//       className='w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center
//       group hover:bg-[#ff5252] '>
//              <FaFacebookF className=' text-[15px] group-hover:text-white ' />
//       </Link>
//     </li>
//     <li className='list-none '>
//       <Link to='/' target='_blank'
//       className='w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center
//       group hover:bg-[#ff5252] '>
//              <RiYoutubeLine className=' text-[20px] group-hover:text-white ' />
//       </Link>
//     </li>
//     <li className='list-none '>
//       <Link to='/' target='_blank'
//       className='w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center
//       group hover:bg-[#ff5252] '>
//              <FaInstagram className=' text-[18px] group-hover:text-white ' />
//       </Link>
//     </li>
//     <li className='list-none '>
//       <Link to='/' target='_blank'
//       className='w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center
//       group hover:bg-[#ff5252] '>
//              <FaLinkedinIn className=' text-[15px] group-hover:text-white ' />
//       </Link>
//     </li>
//   </ul>
//   <p className=' text-[13px] text-center !mb-0 '>
//       © <span className='link transition  cursor-pointer '>{currentYear} </span>  - Ecommerce Template
//   </p>

//   <div className="footimg flex items-center cursor-pointer  ">
// <img src={imageArray[0].default} alt="" />
// <img src={imageArray[1].default} alt="" />
// <img src={imageArray[2].default} alt="" />
// <img src={imageArray[3].default} alt="" />
// <img src={imageArray[4].default} alt="" />
//   </div>
//   </div>
//     </div>



// {/* CartPannel */}

//  <Drawer
//             open={context.openCartPannel} 
//            onClose={context.toggleCartPannel(false)}
//             anchor='right'
//             className='cartPannel'
//             >
//               <div className="  w-[400px] flex flex-col    ">
    
//      <div className="flex items-center justify-between  !py-3 !px-4 gap-3] 
//                 border-b border-[#0000003d] overflow-hidden ">
//                 <h1 className=' text-[18px] font-[500] '>Shopping cart ({context?.cartData?.length}) </h1>
//                  <IoClose className=' text-[25px] font-bold cursor-pointer '  onClick={context.toggleCartPannel(false)} />
//                 </div>
//                 {
//                   context?.cartData?.length !== 0 ?
//                 <CartPannel data={context?.cartData}/>
//                 :
//                 <>
//                 <div className=' !pt-10 flex items-center justify-center flex-col'>
//                   <img src="/empty-cart.png" 
//                   alt=""
//                   className='w-[150px] '
//                   />
//                   <h3>Your Cart is Currently Empty</h3>
//                   <Link to='/'> 
//                   <Button
//                    onClick={context.toggleCartPannel(false)}
//                   className='btn-org btn-sm'>Continue Shopping</Button> </Link>
//                 </div>
//                 </>


//                 }
    
             
//               </div>
               
           
//           </Drawer>

//  <Dialog
//         open={context?.openProductDetailModal.open}
//         fullWidth={context?.fullWidth}
//         maxWidth={context?.maxWidth}
//         slots={{
//           transition: Transition,
//         }}
//         keepMounted
//         onClose={context?.handleClose }
//         aria-describedby="alert-dialog-slide-description"
//         className='productModal !rounded-md'
//       >
        
//         <DialogContent>
//          <div className="flex items-center w-full prodModalContainer relative  ">
//            <Button className=' !w-[45px] !h-[45px] !text-[35px] !min-w-[40px] !rounded-full !text-[black] !absolute  !-top-3
//           !-right-4 !bg-[#f1f1f1]  '
//            onClick={context?.handleClose}><IoClose/></Button>

//           {
//             context?.openProductDetailModal?.item?.length !== 0 &&
//             <>
//             <div className="col1 w-[40%] overflow-hidden ">
//             <ProductZoom images={context?.openProductDetailModal?.item?.images} />
            
//           </div>
//           <div className="col2 w-[60%] !py-8 !px-8 productContent ">
//              <ProductContent item={context?.openProductDetailModal?.item}/>
//           </div>
//             </>
//           }
          
          
//          </div>
//         </DialogContent>
        
//       </Dialog>
//     </>
//   )



return(
  <>
  <footer className="bg-[#fafafa] !pt-20 !pb-3">
  <div className="container !mx-auto !px-4">
    {/* --- Top Icons Section --- */}
    <div className="flex flex-wrap items-center justify-center gap-5 lg:gap-2 !pb-10">
      {[
        { Icon: LiaShippingFastSolid, title: "Free Shipping", text: "For all Orders Over $100" },
        { Icon: PiKeyReturn, title: "30 Days Returns", text: "For an Exchange Product" },
        { Icon: BsWallet2, title: "Secured Payment", text: "Payment Cards Accepted" },
        { Icon: CiGift, title: "Special Gifts", text: "Our First Product Order" },
        { Icon: BiSupport, title: "Support 24/7", text: "Contact us Anytime" },
      ].map(({ Icon, title, text }, i) => (
        <div
          key={i}
          className="flex flex-col items-center justify-center text-center group 
          w-[45%] sm:w-[30%] md:w-[22%] lg:w-[15%] gap-3"
        >
          <Icon className="text-[40px] md:text-[45px] lg:text-[50px] text-black transition-all duration-300 group-hover:text-[#ff5252] group-hover:-translate-y-2" />
          <h3 className="text-[15px] md:text-[16px] font-[600] !mt-2 text-[#000000e0]">{title}</h3>
          <p className="text-[12px] font-[500]">{text}</p>
        </div>
      ))}
    </div>

    <hr className="border-[#808080b4]" />

    {/* --- Middle Footer Content --- */}
    <div className="flex flex-wrap lg:flex-nowrap !py-8 gap-8">
      {/* Contact Section */}
      <div className="w-full md:w-[50%] lg:w-[25%] border-b md:border-b-0 lg:border-r border-[rgba(0,0,0,0.2)] !pb-6 lg:pb-0 !pr-0 lg:!pr-6">
        <h2 className="text-[18px] font-[600] !mb-4 text-[#000000be]">Contact us</h2>
        <p className="text-[14px] font-[400] !pb-4">
          Classyshop - Mega Super Store <br />
          507-Union Trade Centre France
        </p>
        <Link className="link text-[14px]" to="mailto:someone@example.com">
          someone@example.com
        </Link>
        <span className="text-[20px] md:text-[25px] font-[600] block w-full !mt-3 text-[#ff5252] !mb-3">
          (+92) 9876-543-210
        </span>
        <div className="flex items-center gap-2">
          <IoChatboxOutline className="text-[35px] md:text-[40px] text-[#ff5252]" />
          <span className="text-[16px] md:text-[18px] font-[600] text-[#000000be]">
            Online Chat <br /> Get Expert Help
          </span>
        </div>
      </div>

      {/* Links Section */}
      <div className="w-full lg:w-[40%] flex flex-wrap md:flex-nowrap !pl-0 lg:!pl-8">
        {/* Products */}
        <div className="w-1/2 !mb-6">
          <h2 className="text-[18px] font-[600] !mb-4 text-[#000000c5]">Products</h2>
          <ul>
            {["Prize drop", "New products", "Best sales", "Contact us", "Site map", "Stores"].map(
              (item, i) => (
                <li key={i} className="list-none text-[15px] !mb-2">
                  <Link className="hover:text-[#ff5252]">{item}</Link>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Our Company */}
        <div className="w-1/2 !mb-6">
          <h2 className="text-[18px] font-[600] mb-4 text-[#000000c5]">Our company</h2>
          <ul>
            {[
              "Delivery",
              "Legal Notice",
              "Term and Conditions of use",
              "About us",
              "Square Payment",
              "Login",
            ].map((item, i) => (
              <li key={i} className="list-none text-[15px] !mb-2">
                <Link className="hover:text-[#ff5252]">{item}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Subscribe Section */}
      <div className="w-full lg:w-[35%] !pl-0 lg:!pl-8">
        <h2 className="text-[18px] font-[600] !mb-4 text-[#000000c5]">Subscribe to newsletter</h2>
        <p className="text-[13px]">
          Subscribe to our latest newsletter to get news about special discounts.
        </p>
        <form className="!mt-5">
          <input
            type="email"
            className="w-full h-[45px] border outline-none !px-4 rounded-sm focus:border-[#000000ec] focus:border-2 !mb-3"
            placeholder="Your Email Address"
          />
          <Button className="btn-org w-full sm:w-auto">SUBSCRIBE</Button>
          <div className="!mt-2">
            <FormControlLabel
              control={<Checkbox />}
              label="I agree to the terms and conditions and the privacy policy"
            />
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* --- Bottom Bar --- */}
  <div className="border-t border-[rgba(0,0,0,0.2)] !py-3 bg-white">
    <div className="container mx-auto !px-4 flex flex-col lg:flex-row items-center justify-between gap-3">
      {/* Social Icons */}
      <ul className="flex items-center justify-center gap-3">
        {[FaFacebookF, RiYoutubeLine, FaInstagram, FaLinkedinIn].map((Icon, i) => (
          <li key={i}>
            <Link
              to="/"
              target="_blank"
              className="w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-[#ff5252]"
            >
              <Icon className="text-[15px] group-hover:text-white" />
            </Link>
          </li>
        ))}
      </ul>

      <p className="text-[13px] text-center">
        © <span className="hover:text-[#ff5252] cursor-pointer">{new Date().getFullYear()}</span> -
        Ecommerce Template
      </p>

      {/* Payment Icons */}
      <div className="flex items-center justify-center flex-wrap gap-2">
        {imageArray.map((img, i) => (
          <img
            key={i}
            src={img.default}
            alt=""
            className="w-[35px] sm:w-[45px] md:w-[55px] object-contain"
          />
        ))}
      </div>
    </div>
  </div>
</footer>


 {/* CartPannel */}

  <Drawer
             open={context.openCartPannel} 
             onClose={context.toggleCartPannel(false)}
             anchor='right'
             className='cartPannel'
             >
               <div className=" w-full   lg:w-[400px] flex flex-col    ">
    
      <div className="flex items-center justify-between  !py-3 !px-4 gap-3] 
                 border-b border-[#0000003d] overflow-hidden ">
                 <h1 className=' text-[18px] font-[500] '>Shopping cart ({context?.cartData?.length}) </h1>
                  <IoClose className=' text-[25px] font-bold cursor-pointer '  onClick={context.toggleCartPannel(false)} />
                 </div>
                 {
                   context?.cartData?.length !== 0 ?
                 <CartPannel data={context?.cartData}/>
                 :
                 <>
                 <div className=' !pt-10 flex items-center justify-center flex-col'>
                   <img src="/empty-cart.png" 
                   alt=""
                   className='w-[150px] '
                   />
                   <h3>Your Cart is Currently Empty</h3>
                   <Link to='/'> 
                   <Button
                    onClick={context.toggleCartPannel(false)}
                   className='btn-org btn-sm'>Continue Shopping</Button> </Link>
                 </div>
                 </>


                 }
    
             
               </div>
               
           
           </Drawer>

  <Dialog
         open={context?.openProductDetailModal.open}
         fullWidth={context?.fullWidth}
         maxWidth={context?.maxWidth}
         slots={{
           transition: Transition,
         }}
         keepMounted
         onClose={context?.handleClose }
         aria-describedby="alert-dialog-slide-description"
        className='productModal !rounded-md'
       >
        
         <DialogContent>
          <div className="flex items-center w-full prodModalContainer relative  ">
            <Button className=' !w-[45px] !h-[45px] !text-[35px] !min-w-[40px] !rounded-full !text-[black] !absolute  !-top-3
           !-right-4 !bg-[#f1f1f1]  '
            onClick={context?.handleClose}><IoClose/></Button>

           {
             context?.openProductDetailModal?.item?.length !== 0 &&
             <>
             <div className="col1 w-[40%] overflow-hidden ">
             <ProductZoom images={context?.openProductDetailModal?.item?.images} />
            
           </div>
           <div className="col2 w-[60%] !py-8 !px-8 productContent ">
              <ProductContent item={context?.openProductDetailModal?.item}/>
           </div>
             </>
           }
          
          
          </div>
         </DialogContent>
        
      </Dialog>


  </>
)




}

export default Footer