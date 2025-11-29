"use client"
import { useState, useEffect } from "react";
import { TiChevronLeft, TiChevronRight } from "react-icons/ti";

export default function Carousel() {
    const images = [
        "/Frame 560.png",
        "/Frame 600.png",
        "/Frame 560.png",
        "/Frame 600.png",
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % images.length);
        }, 7000);

        return () => clearInterval(interval);
    }, [images.length]);

    const prev = () => {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const next = () => {
        setIndex((prev) => (prev + 1) % images.length);
    };

    return (
        <div className="relative w-full max-w-3xl my-4 mx-auto overflow-hidden rounded-lg">
            <div className="flex transition-transform duration-1000 ease-in-out" style={{ transform: `translateX(-${index * 100}%)` }}>
                {images.map((img, i) => (
                <img key={i} src={img} className="w-full h-full" alt="carousel"/>
                ))}
            </div>
            <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full cursor-pointer"><TiChevronLeft size={26} /></button>
            <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full cursor-pointer"><TiChevronRight size={26} /></button>
        </div>
    );
}
