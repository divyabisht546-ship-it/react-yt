import React from 'react'
import { useParams } from 'react-router-dom'

const Coursedetail = () => {
    // yaha pehh hamm joo bhii / kee pichee likhenge woh hamme ek id degaa
    const params=useParams()
    console.log(params.courseid);
  return (
    <div>
      <h2>{params.courseid}Course Detail page</h2>
    </div>
  )
}

export default Coursedetail
