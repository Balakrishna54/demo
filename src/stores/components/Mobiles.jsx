
import React from 'react'
import { mobileData } from '../data/mobiles'
import { Link } from 'react-router-dom'

const Mobiles = () => {
    const firstFiveImages = mobileData.slice(0,5)

  return (
   <>
    <div className="proTitle">
        <h2>Mobiles</h2>
      </div>
   <div className='proSection'>
        {
            firstFiveImages.map((item)=>{
                return(
                    <div className='imgBox' key={item.id}>
                        <Link to={`/mobiles/${item.id}`}>
                        <img className='proImage' src={item.image} alt={item.name} />
                        <div className="product-info">
                            <h4>{item.name}</h4>
                            <p>${item.price}</p>
                        </div>
                   </Link>
                    </div>
                )
            })
        }
    </div>
   </>
  )
}

export default Mobiles