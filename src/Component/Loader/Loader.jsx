import React from 'react'
import Loaderimag from '../images/newload.png'
import './Loader.css'

const Loader = () => {
    return (
        <div className='loader flex flex-c'>
            <img src={Loaderimag} alt='loader' />
        </div>
    )
}

export default Loader