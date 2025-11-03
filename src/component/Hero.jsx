import React from 'react'
import { useNavigate } from 'react-router-dom'

function Hero() {
  const navigate = useNavigate()

  return (
    <div className="bg-yellow-200 h-96 lg:m-8 sm:m-10 flex  flex-col justify-center items-center">
      <h1>Hero</h1>
      <button onClick={() => navigate('/contact')}>Contact</button>
    </div>

    ///dkmdkmdk
  )
}

export default Hero