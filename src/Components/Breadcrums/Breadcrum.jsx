// import React from 'react'
// import './Breadcrums.css'
// // import {  } from "module";
// import arr_icon from '../Assets/breadcrum_arrow.png'

// export const Breadcrum = (props) => {
//   const {product} =props;
//   return (
//     <div className="breadcrum">
//       Home <img src={arr_icon} alt="" /> Shop <img src={arr_icon} alt="" /> {product.category} <img src={arr_icon} alt="" /> {product.name}

//     </div>
//   )
// }
// export default Breadcrum

import React from 'react';
import './Breadcrums.css';
import arr_icon from '../Assets/breadcrum_arrow.png';

const Breadcrum = (props) => {
  const { product } = props;

  // ✅ Render nothing or fallback if product is undefined
  if (!product) return null; // or <></> or <div className="breadcrum">Home</div>

  return (
    <div className="breadcrum">
      Home <img src={arr_icon} alt="arrow" /> Shop <img src={arr_icon} alt="arrow" /> {product.category} <img src={arr_icon} alt="arrow" /> {product.name}
    </div>
  );
};

export default Breadcrum;
