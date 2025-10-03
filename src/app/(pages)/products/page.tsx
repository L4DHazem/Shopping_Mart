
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


import Image from 'next/image'
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon, StarHalfIcon, StarIcon } from 'lucide-react';
import Link from 'next/link';
import Addtocart from '@/components/AddtoCart/Addtocart';
import AddToWishlist from '@/components/Addtowichlist/Addtowichlist';



export default async function products() {

  const response = await fetch('https://ecommerce.routemisr.com/api/v1/products');

  const { data: products }: { data: productsI[] } = await response.json();

  return <>

    <div className="container mx-auto">

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5  mt-5">

        {
          products.map((product) => <div key={product.id} className=" p-1">



            <Card className='py-2 mb-3'>
              <Link href={'/products/' + product.id}>
                <Image className='w-full' src={product.imageCover} alt='' width={300} height={300} />
                <CardHeader>
                  <CardTitle>{product.title.split(' ', 2)}</CardTitle>
                  <CardDescription>{product.category.name}</CardDescription>
                  <CardAction>{product.brand.name}</CardAction>
                </CardHeader>
                <CardContent>
                  <div className="flex">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-yellow-500">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-yellow-500">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-yellow-500">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-yellow-500">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
                    </svg>

                    <StarHalfIcon className='text-yellow-500' />

                    <p>{product.ratingsAverage}</p>
                  </div>
                  <p className='pt-2'>Price : <span className="text font-bold">{product.price} EGP</span> </p>
                </CardContent>
              </Link>
              <div className='flex justify-around items-center'>
              <Addtocart productId={product.id}/>
              <AddToWishlist productId={product.id}/>
              </div>
            </Card>


          </div>)
        }

      </div >

    </div>


  </>

}
