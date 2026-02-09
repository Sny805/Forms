import React, { useEffect, useState } from 'react'
import { data } from './constants';

function ImageSlider() {
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const nextImage = () => {
        setActiveImageIndex((activeImageIndex + 1) % (data.length));
    }

    const previousImage = () => {
        setActiveImageIndex(!activeImageIndex ? data.length - 1 : activeImageIndex - 1)
        // if (activeImageIndex === 0) setActiveImageIndex(data.length - 1)
        // else
        //     setActiveImageIndex(activeImageIndex - 1);
    }

    useEffect(() => {
        const timer = setTimeout(() => nextImage(), 5000)
        return () => { clearTimeout(timer) }
    }, [activeImageIndex])

    return (
        <>
            <div className="flex justify-center">
                <button className="font-bold p-4 m-10" onClick={previousImage}>previous</button>
                {
                    data.map((img, i) => <img key={i} src={img} alt="wallpaper" className={"w-[800px] h-[400px] object-contain " + (activeImageIndex == i ? "block" : "hidden")} />)
                }
                <button className="font-bold p-4 m-10" onClick={nextImage}>next</button>
            </div>
            <div className='inline'>
                <span>Hello</span> <span>Hi</span>
            </div>
        </>

    )
}

export default ImageSlider
