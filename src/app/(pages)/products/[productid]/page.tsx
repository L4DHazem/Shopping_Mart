
import React from 'react'
import { Params } from 'next/dist/server/request/params';
import { productsI } from '@/intefaces/product';

import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import { ShoppingCartIcon, StarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from 'embla-carousel-autoplay';
import ProductSlider from './../../../../components/productslider/productslider';
import Addtocart from '@/components/AddtoCart/Addtocart';


export default async function productdetails({ params }: { params: Params }) {

    let { productid } = await params;


    const response = await fetch('https://ecommerce.routemisr.com/api/v1/products/' + productid);

    const { data: product }: { data: productsI } = await response.json();



    return <>

        <div className="container mx-auto mb-5">



            <Card className='grid md:grid-cols-3 mt-5 items-center '>
                <div className='col-span-1'>

                    <ProductSlider images={product.images} altcontent={product.title} />

                </div>
                <div className='md:col-span-2 space-y-4 p-4'>

                    <CardHeader>
                        <CardDescription>{product.brand.name}</CardDescription>
                        <CardTitle className='text-2xl'>{product.title}</CardTitle>
                        <CardDescription>{product.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <CardDescription>{product.category.name}</CardDescription>
                        <div className="flex justify-between items-center mt-3 ">
                            <p className='flex gap-1'><StarIcon className='text-yellow-400' /> <span>{product.ratingsAverage}</span> </p>
                            <p className=''> Remaining <span>{product.ratingsQuantity}</span> </p>
                        </div>
                        <div className="flex justify-between items-center mt-3 ">
                            <p className=''> Quantity:  <span>{product.quantity}</span> </p>
                            <p className='flex gap-1 items-center'> <span className='text-xl font-semibold'>{product.price}</span> EGP </p>
                        </div>
                    </CardContent>
                    <Addtocart productId={product.id}/>

                </div>
            </Card>

        </div>

    </>

}
