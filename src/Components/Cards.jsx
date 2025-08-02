import React, { useEffect, useState } from 'react'
import Coffee_branch from '../assets/branch.svg'
import 'animate.css';

function Cards() {
    const [items , setItems] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        fetch(`https://coffee-shop-api-sandy.vercel.app/api/v1/products`)
        .then(response => response.json())
        .then(json => setItems(json))
    }, [])

    const handleButton = () => {
        setShowAll(true);
    }

    //display 8 items using slice method
    const itemsDisplay = showAll ? items : items.slice(0,8);
  return (
    <>
    <div className="flex flex-col mb-10">
        <img src={Coffee_branch} className='-mt-50 w-75' alt="icon" />
        <h1 className='text-3xl font-bold text-amber-950 text-center animate__animated animate__fadeIn duration-1000 delay-500'>Enjoy a new blend of coffee style</h1>
        <span className='text-md text-[#707070] mt-3 text-center animate__animated animate__fadeIn duration-1000 delay-500'>Explore all flavours of coffee with us. There is always a new cup worth experiencing</span>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-5 mt-10 animate__animated animate__fadeInUpBig duration-1000 delay-500">
            {itemsDisplay.map((item, index) => {
                return(
                    <div key={index} className="border-1 border-[#F9C06A] rounded-2xl">
                        <div className="flex flex-col text-center bg-[#FFF9F1] items-center justify-center rounded-2xl pb-8">
                            <img src={item.image} className='rounded-tl-2xl rounded-tr-2xl w-full h-80' alt="image" />
                            <h1 className='text-2xl font-bold text-amber-950 mt-8'>{item.title}</h1>
                            <span className='text-lg text-amber-950'>⭐{item.rating.rate}</span>
                            <span className='text-lg text-amber-950 font-semibold'>${item.price}</span>
                            <button className='bg-[#F9C06A] text-xl rounded-full mt-5 px-5 py-2 w-fit hover:bg-[#edc383]'>Add to Cart</button>
                        </div>
                    </div>
                )
            })}
        </div>
        {!showAll && (
            <button className='button type1 mt-8 m-auto' onClick={handleButton}><span className='btn-txt'>See All</span></button>
        )}
    </div>
    </>
  )
}

export default Cards
