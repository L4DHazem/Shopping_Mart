"use client";

import { Button } from "../ui/button";
import { Loader2, HeartIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { AddToWishlistAction } from "@/app/(pages)/products/_action/addtowishlist.action";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AddToWishlist({ productId }: { productId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);

  const session = useSession();
  const router = useRouter();

  async function addProductToWishlist() {
    if (session.status == 'authenticated') {
      try {
        setIsLoading(true);
        const { ok, data } = await AddToWishlistAction(productId);

        if (ok && data.status === "success") {
          toast.success(data.message || "Product added to wishlist!");
          setIsInWishlist(true);
        } else {
          toast.error(data.message || "Failed to add product to wishlist");
        }
      } catch (error) {
        toast.error("Something went wrong while adding to wishlist");
        console.error(error);
      } 
        setIsLoading(false);
      
    } else {
      router.push('/login');
    }
  }

  return (
    <Button
      disabled={isLoading || isInWishlist}
      onClick={addProductToWishlist}
      variant={isInWishlist ? "default" : "outline"}
      size="icon"
      className="cursor-pointer"
    >
      {isLoading ? (
        <Loader2 className="animate-spin h-4 w-4" />
      ) : (
        <HeartIcon className={`h-4 w-4 ${isInWishlist ? 'fill-red-500 text-red-500' : ''}`} />
      )}
    </Button>
  );
}