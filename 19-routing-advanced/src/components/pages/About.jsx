
import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {

  const navigate = useNavigate()

  // Function given by react-router-dom
  // Isse hum decide karte hain ki kahan navigate karna hai.

  return (
    <div>
      <h2>About Page</h2>

      <div>
        <button
          onClick={() => {
            navigate('/')
          }}
          className='bg-emerald-400 px-5 rounded py-2 m-2 cursor-pointer active:scale-95'
        >
          Return to home page
        </button>

        {/* navigate(-1) se previous page par ja sakte hain */}

        <button
          onClick={() => {
            navigate(-1)
          }}
          className='bg-emerald-400 px-5 rounded py-2 m-2 cursor-pointer active:scale-95'
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default About
