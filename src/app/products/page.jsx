"use client"
import React, { useEffect, useState } from 'react'
import Product from '../components/Product';

function Products() {

    const [products, setProducts] = useState([]);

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

    useEffect(() => {
        getProducts();
    }, []);

    return (
        <div>
            <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 place-items-center gap-8 my-8">
                {products.slice(0, 8).map((item, index) => (
                    <Product key={index} id={item.id} image={item.images[0]} title={item.title} price={item.price} sold={item.sold} stars={item.stars} reviewCount={item.reviewCount} />
                ))}
            </div>
        </div>
    )
}

export default Products
