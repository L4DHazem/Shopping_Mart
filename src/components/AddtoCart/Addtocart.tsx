"use client";

import { CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { Loader2, ShoppingCartIcon } from "lucide-react";
import { useState, useContext } from "react";
import toast from "react-hot-toast";
import { CartContext } from "@/components/Context/Cartcontext";
import { AddToCartAction } from "@/app/(pages)/products/_action/addtocart.action";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Addtocart({ productId }: { productId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const { refreshCart } = useContext(CartContext);

  const session = useSession();

  let router = useRouter();

  async function addProductToCart() {

    if (session.status == 'authenticated') {
      try {
        setIsLoading(true);

        const { ok, data } = await AddToCartAction(productId)

        if (ok && data.status === "success") {
          toast.success(data.message || "Product added to cart!");
          await refreshCart();
        } else {
          toast.error(data.message || "Failed to add product to cart");
        }
      } catch (error) {
        toast.error("Something went wrong while adding to cart");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    } else {

      router.push('/login')

    }
  }


  return (
    <CardFooter className="flex gap-2">
      <Button
        disabled={isLoading}
        onClick={addProductToCart}
        className="grow cursor-pointer"
      >
        {isLoading ? <Loader2 className="animate-spin" /> : <ShoppingCartIcon />}
        Add To Cart
      </Button>
    </CardFooter>
  );
}


