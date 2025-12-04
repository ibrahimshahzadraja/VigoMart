"use client"
import Link from "next/link"
import React, { useEffect, useState, useRef } from "react"
import Product from "./components/Product"
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import gsap from "gsap";
import { categories } from "@/utils/constants";
import { useRouter } from "next/navigation";
import Footer from "./components/Footer";
import Carousel from "./components/Carousel";

export default function Home() {

	const [products, setProducts] = useState(null);
	const categoriesRef = useRef(null);
	const containerRef = useRef(null);
	const scrollTween = useRef(null);

	const router = useRouter();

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

	const Skeleton = ({ className }) => (
        <div className={`bg-gray-300 animate-pulse ${className}`} />
    );

	return (
		<>
			<div className="flex sm:h-[300px]">
				<div className="sm:flex hidden flex-col gap-5 px-8 py-2 border-r border-gray-300 lg:w-1/5 md:w-1/3  h-full text-xs">
					{categories.map((item, index) => (
						<Link key={index} href={item.link} className="flex items-center gap-2">{<item.icon />}{item.category}</Link>
					))}
				</div>
				<Carousel />
			</div>
			<div className="sm:px-10 px-3 sm:py-15 py-5">
				<div className="flex items-center gap-2 my-3 mb-7">
					<div className="w-[13px] h-[25px] bg-secondary rounded-sm"></div>
					<span className="text-secondary font-semibold">Today</span>
				</div>
				<h2 className="sm:text-xl text-md font-semibold">Flash Sales</h2>
				<div className="grid xl:grid-cols-6 lg:grid-cols-4 md:grid-cols-3 grid-cols-2 place-items-center gap-8 my-8">
					{products ? products.slice(0, 8).map((item, index) => (
						<Product key={index} id={item.id} image={item.images[0]} title={item.title} price={item.price} sold={item.sold} stars={item.stars} reviewCount={item.reviewCount} inWishlist={item.inWishlist} />
					)) : Array(4).fill(0).map((_, index) => <Skeleton key={index} className="sm:w-40 w-34 sm:h-64 h-40 rounded-md" />)}
				</div>
				<div className="flex justify-center mt-8">
					<button className="bg-secondary px-4 py-2 rounded-sm text-white sm:text-base text-sm cursor-pointer" onClick={() => router.push("/products")}>View All Products</button>
				</div>
				<div className="w-full h-[1px] bg-gray-300 my-8"></div>
				<div className="flex items-center gap-2 my-3 mb-7">
					<div className="w-[13px] h-[25px] bg-secondary rounded-sm"></div>
					<span className="text-secondary font-semibold">Categories</span>
				</div>
				<div className="flex justify-between">
					<h2 className="sm:text-xl text-md font-semibold">Browse By Category</h2>
					<div className="flex items-center gap-4">
          				<FaArrowLeft className="bg-[#F5F5F5] rounded-full w-6 h-6 p-1 cursor-pointer" onMouseDown={() => startScroll("left")} onMouseUp={stopScroll} onMouseLeave={stopScroll} onTouchStart={() => startScroll("left")} onTouchEnd={stopScroll} />
          				<FaArrowRight className="bg-[#F5F5F5] rounded-full w-6 h-6 p-1 cursor-pointer" onMouseDown={() => startScroll("right")} onMouseUp={stopScroll} onMouseLeave={stopScroll} onTouchStart={() => startScroll("right")} onTouchEnd={stopScroll}/>
					</div>
				</div>
				<div className="overflow-hidden" ref={containerRef}>
					<div ref={categoriesRef} className="flex sm:gap-36 gap-10 categories">
						{categories.map((item, index) => (
							<Link key={index} href={item.link} className="border border-gray-400 hover:bg-secondary hover:text-white transition-all rounded-sm sm:w-[120px] w-[80px] sm:h-[120px] h-[80px] flex-shrink-0 flex flex-col justify-center items-center gap-2 mt-5 cursor-pointer">
								<div className="w-[40%] h-[40%] flex justify-center items-center">
									<item.icon className="w-full h-full" />
								</div>
								<span className="sm:text-xs text-[8px] text-center">{item.category}</span>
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
					<h2 className="sm:text-xl text-md font-semibold">Best Selling Products</h2>
					<button className="bg-secondary sm:px-4 sm:py-2 px-2 py-1 rounded-sm text-white cursor-pointer" onClick={() => router.push("/products")}>View All</button>
				</div>
				<div className="grid xl:grid-cols-6 lg:grid-cols-4 md:grid-cols-3 grid-cols-2 place-items-center gap-8 my-8 mb-16">
					{products ? products.slice(0, 8).map((item, index) => (
						<Product key={index} id={item.id} image={item.images[0]} title={item.title} price={item.price} sold={item.sold} stars={item.stars} reviewCount={item.reviewCount} inWishlist={item.inWishlist} />
					)) : Array(4).fill(0).map((_, index) => <Skeleton key={index} className="sm:w-40 w-34 sm:h-50 h-40 rounded-md" />)}
				</div>
				<img src="/Frame 600.png" alt="" className="rounded-md w-[95%] mx-auto" />
				<div className="flex items-center gap-2 mt-14 mb-7">
					<div className="w-[13px] h-[25px] bg-secondary rounded-sm"></div>
					<span className="text-secondary font-semibold">Our Products</span>
				</div>
				<h2 className="sm:text-xl text-md font-semibold">Explore Our Products</h2>
				<div className="grid xl:grid-cols-6 lg:grid-cols-4 md:grid-cols-3 grid-cols-2 place-items-center gap-8 my-8">
					{products ? products.slice(0, 8).map((item, index) => (
						<Product key={index} id={item.id} image={item.images[0]} title={item.title} price={item.price} sold={item.sold} stars={item.stars} reviewCount={item.reviewCount} inWishlist={item.inWishlist} />
					)) : Array(4).fill(0).map((_, index) => <Skeleton key={index} className="sm:w-40 w-34 sm:h-50 h-40 rounded-md" />)}
				</div>
				<div className="flex justify-center mt-8">
					<button className="bg-secondary px-4 py-2 rounded-sm text-white sm:text-base text-sm cursor-pointer" onClick={() => router.push("/products")}>View All Products</button>
				</div>
				<div className="flex items-center sm:justify-around justify-between md:mt-20 mt-10 mb-2">
					<div className="flex-1 flex flex-col justify-center items-center gap-2">
						<img src="/fast_delivery_home.png" alt="Fast Delivery" className="sm:w-16 w-8 sm:h-16 h-8" />
						<h2 className="font-bold sm:text-sm text-[8px]">FAST DELIVERY</h2>
						<p className="sm:text-[10px] text-[7px]">Get your order quickly</p>
					</div>
					<div className="flex-1 flex flex-col justify-center items-center gap-2">
						<img src="/customer_service_home.png" alt="Customer Service" className="sm:w-16 w-8 sm:h-16 h-8" />
						<h2 className="font-bold sm:text-sm text-[8px]">24/7 CUSTOMER SERVICE</h2>
						<p className="sm:text-[10px] text-[7px]">Friendly 24/7 customer support</p>
					</div>
					<div className="flex-1 flex flex-col justify-center items-center gap-2">
						<img src="/money_back_gurantee_home.png" alt="Money Back Gurantee" className="sm:w-16 w-8 sm:h-16 h-8" />
						<h2 className="font-bold sm:text-sm text-[8px]">MONEY BACK GURANTEE</h2>
						<p className="sm:text-[10px] text-[7px]">We return moeny within 7 days</p>
					</div>
				</div>
			</div>
			<Footer />
		</>
	)
}