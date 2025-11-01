"use client"
import Link from "next/link"
import React, { useEffect, useState, useRef } from "react"
import Product from "./components/Product"
import { RiComputerLine } from "react-icons/ri";
import { IoShirtOutline } from "react-icons/io5";
import { MdOutlineHeadphones } from "react-icons/md";
import { CiBasketball } from "react-icons/ci";
import { IoCarSportOutline } from "react-icons/io5";
import { MdOutlineHealthAndSafety } from "react-icons/md";
import { LuMicrowave } from "react-icons/lu";
import { BsBasket } from "react-icons/bs";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import gsap from "gsap";
import { categories } from "@/utils/constants";

export default function Home() {

	const [products, setProducts] = useState([]);
	const categoriesRef = useRef(null)
	const containerRef = useRef(null)
	const scrollTween = useRef(null)
	const [scrollPos, setScrollPos] = useState(0)

	async function getProducts(){
		const response = await fetch("/api/product/get", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        })
		const data = await response.json();

		if(data.success){
			setProducts(data.data);
		}
	}

	const startScroll = (direction) => {
		stopScroll();

		scrollTween.current = gsap.to({}, {
			duration: 0.02,
			repeat: -1,
			onRepeat: () => {
			const containerWidth = containerRef.current.offsetWidth;
			const contentWidth = categoriesRef.current.scrollWidth;

			let currentX = gsap.getProperty(categoriesRef.current, "x");
			currentX = parseFloat(currentX) || 0;

			const step = 8;
			let nextX = direction === "right" ? currentX - step : currentX + step;

			const maxScroll = -(contentWidth - containerWidth);

			if (nextX > 0) nextX = 0;
			if (nextX < maxScroll) nextX = maxScroll;

			gsap.set(categoriesRef.current, { x: nextX });
			},
		});
	};

	const stopScroll = () => {
	scrollTween.current?.kill();
	};

	useEffect(() => {
		getProducts();
	}, [])

	return (
		<>
			<div className="flex sm:h-[300px]">
				<div className="sm:flex hidden flex-col gap-5 px-8 py-2 border-r border-gray-300 lg:w-1/5 md:w-1/3  h-full text-xs">
					{categories.map((item, index) => (
						<Link key={index} href={item.link} className="flex items-center gap-2">{<item.icon />}{item.category}</Link>
					))}
				</div>
				<div className="sm:w-2/3 sm:mx-auto">
					<img src="/Frame 560.png" alt="" className="px-5 pt-5 mx-auto h-full object-contain" />
				</div>
			</div>
			<div className="px-10 py-15">
				<div className="flex items-center gap-2 my-3 mb-7">
					<div className="w-[13px] h-[25px] bg-secondary rounded-sm"></div>
					<span className="text-secondary font-semibold">Today</span>
				</div>
				<h2 className="text-xl font-semibold">Flash Sales</h2>
				<div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 place-items-center gap-8 my-8">
					{products.slice(0, 8).map((item, index) => (
						<Product key={index} image={item.images[0]} title={item.title} price={item.price} sold={item.sold} stars={item.stars} reviewCount={item.reviewCount} />
					))}
				</div>
				<div className="flex justify-center mt-8">
					<button className="bg-secondary px-4 py-2 rounded-sm text-white">View All Products</button>
				</div>
				<div className="w-full h-[1px] bg-gray-300 my-8"></div>
				<div className="flex items-center gap-2 my-3 mb-7">
					<div className="w-[13px] h-[25px] bg-secondary rounded-sm"></div>
					<span className="text-secondary font-semibold">Categories</span>
				</div>
				<div className="flex justify-between">
					<h2 className="text-xl font-semibold">Browse By Category</h2>
					<div className="flex items-center gap-4">
          				<FaArrowLeft className="bg-[#F5F5F5] rounded-full w-6 h-6 p-1 cursor-pointer" onMouseDown={() => startScroll("left")} onMouseUp={stopScroll} onMouseLeave={stopScroll}/>
          				<FaArrowRight className="bg-[#F5F5F5] rounded-full w-6 h-6 p-1 cursor-pointer" onMouseDown={() => startScroll("right")} onMouseUp={stopScroll} onMouseLeave={stopScroll}/>
					</div>
				</div>
				<div className="overflow-hidden" ref={containerRef}>
					<div ref={categoriesRef} className="flex sm:gap-36 gap-10 categories">
						{categories.map((item, index) => (
							<Link key={index} href={item.link} className="border border-gray-500 rounded-sm w-[120px] h-[120px] flex-shrink-0 flex flex-col justify-center items-center gap-2 mt-5 cursor-pointer">
								<div className="w-[40%] h-[40%] flex justify-center items-center">
									<item.icon className="w-full h-full" />
								</div>
								<span className="text-xs text-center">{item.category}</span>
							</Link>
						))}
					</div>
				</div>
				<div className="w-full h-[1px] bg-gray-300 my-8"></div>
				<div className="flex items-center gap-2 my-3 mb-7">
					<div className="w-[13px] h-[25px] bg-secondary rounded-sm"></div>
					<span className="text-secondary font-semibold">This Month</span>
				</div>
				<div className="flex justify-between">
					<h2 className="text-xl font-semibold">Best Selling Products</h2>
					<button className="bg-secondary px-4 py-2 rounded-sm text-white">View All</button>
				</div>
				<div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 place-items-center gap-8 my-8 mb-16">
					{products.slice(0, 4).map((item, index) => (
						<Product key={index} image={item.images[0]} title={item.title} price={item.price} sold={item.sold} stars={item.stars} reviewCount={item.reviewCount} />
					))}
				</div>
				<img src="/Frame 600.png" alt="" className="rounded-md w-[85%] mx-auto" />
			</div>
		</>
	)
}