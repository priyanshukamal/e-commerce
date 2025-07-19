import React from 'react'
import './NewsLetter.css'


export const NewsLetter = () => {
  return (
    <div className='newsletter' >
        <h1>GET EXCLUSIVE OFFERS ON YOUR E-MAIL</h1>
        <p>Subscribe to our newsletter and stay up to date</p>
        <div>
            <input type="e-mail" placeholder='Enter e-mail' />
            <button>Subscribe</button>
        </div>
    </div>
    
  )
}
