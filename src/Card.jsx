import React from 'react'

const Card = (props) => {
    return (
        <div className='card'>
            <a href={props.elem.url} target='_blank'>
                <img src={props.elem.download_url} alt="" />
            </a>
                <h2>{props.elem.author}</h2>
            
        </div>
    )
}

export default Card