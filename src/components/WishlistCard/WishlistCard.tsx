"use client";

import { WishlistItemI } from '@/intefaces/wishlist';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { HeartIcon, ShoppingCartIcon, StarHalfIcon, TrashIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { RemoveFromWishlistAction } from '@/app/(pages)/wichlist/_action/removefromwishlist.action';
import Addtocart from '@/components/AddtoCart/Addtocart';

interface WishlistCardProps {
  wishlistItem: WishlistItemI;
  onRemove: (productId: string) => Promise<{ ok: boolean; data: any }>;
}

export default function WishlistCard({ wishlistItem, onRemove }: WishlistCardProps) {
  const [isRemoving, setIsRemoving] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  
  if (!wishlistItem || !wishlistItem.product || !wishlistItem._id) {
    return null;
  }

  const handleRemove = async () => {
    try {
      setIsRemoving(true);
      const result = await onRemove(wishlistItem.product.id);
      
      if (result.ok && result.data.status === "success") {
        toast.success("product removed from wichlist");
        setIsRemoved(true);
      } else {
        toast.error(result.data.message || "failed to remove product from wichlist");
      }
    } catch (error) {
      toast.error("somthing went wrong while removing product from wichlist");
      console.error(error);
    } finally {
      setIsRemoving(false);
    }
  };

  if (isRemoved) {
    return null; 
  }

  return (
    <Card className='py-2 mb-3 relative'>
      <Link href={'/products/' + wishlistItem.product.id}>
        <Image 
          className='w-full' 
          src={wishlistItem.product.imageCover} 
          alt={wishlistItem.product.title} 
          width={300} 
          height={300} 
        />
        <CardHeader>
          <CardTitle>{wishlistItem.product.title.split(' ', 2).join(' ')}</CardTitle>
          <CardDescription>{wishlistItem.product.category.name}</CardDescription>
          <CardAction>{wishlistItem.product.brand.name}</CardAction>
        </CardHeader>
        <CardContent>
          <div className="flex">
            {[...Array(4)].map((_, i) => (
              <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-yellow-500">
                <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clipRule="evenodd" />
              </svg>
            ))}
            <StarHalfIcon className='text-yellow-500' />
            <p className="ml-1">{wishlistItem.product.ratingsAverage}</p>
          </div>
          <p className='pt-2'>price : <span className="text font-bold">{wishlistItem.product.price} EGP</span></p>
        </CardContent>
      </Link>
      
      <div className='flex justify-around items-center p-4'>
        <Addtocart productId={wishlistItem.product.id} />
        
        <Button
          disabled={isRemoving}
          onClick={handleRemove}
          variant="destructive"
          size="icon"
          className="cursor-pointer"
        >
          {isRemoving ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          ) : (
            <TrashIcon className="h-4 w-4" />
          )}
        </Button>
      </div>
    </Card>
  );
}
