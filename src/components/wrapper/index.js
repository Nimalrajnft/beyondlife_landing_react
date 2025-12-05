import React from 'react'
import Header from "../header/index.js"
import Footer from "../footer/index.js"
import "../../styles/reset.css";
// import "../../styles/styles.scss"
const index = ({children}) => {
  return (
    <>
    <Header/>
    <div className='wrapper-content-area'>
        {children}
    </div>
    <Footer/>
    </>
  )
}

export default index;
