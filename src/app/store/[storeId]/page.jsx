"use client"
import React from 'react'
import { useParams } from 'next/navigation'

const page = () => {

    const { storeId } = useParams()

    return (
        <div>
            Store ID: {storeId}
        </div>
    )
}

export default page
