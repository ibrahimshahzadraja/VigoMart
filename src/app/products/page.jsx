"use client"
import React, { useEffect, useState } from 'react'
import Product from '../components/Product';
import { useSearchParams } from 'next/navigation';

function Products() {

    const [products, setProducts] = useState([]);

    const q = useSearchParams().get('q');

	async function getProducts(){
        let response;
        console.log("Query:", q);
        if(q){
            response = await fetch("/api/product/getSimilar", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ q })
            })
        } else{
            response = await fetch("/api/product/get", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })
        }
		const data = await response.json();

		if(data.success){
			setProducts(data.data);
		}
	}

    useEffect(() => {
        getProducts();
    }, [q]);

    return (
        <div>
            <div className="grid xl:grid-cols-6 lg:grid-cols-4 md:grid-cols-3 grid-cols-2 place-items-center gap-8 my-8">
                {products.slice(0, 8).map((p, index) => {
                    let item, inWishlist;
                    if(q){
                        item = p.product_row
                        inWishlist = p.inWishlist;
                    } else{
                        item = p
                        inWishlist = p.inWishlist;
                    }
                    return (<Product key={index} id={item.id} image={item.images[0]} title={item.title} price={item.price} sold={item.sold} stars={item.stars} reviewCount={item.reviewCount} inWishlist={inWishlist} />)
                })}
            </div>
        </div>
    )
}

export default Products
