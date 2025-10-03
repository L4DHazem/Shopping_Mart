
"use client";

import { useState, useContext } from "react";
import Link from "next/link";
import {
  Loader2,
  ShoppingCartIcon,
  UserIcon,
  HeartIcon,
  Menu,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { CartContext } from "../Context/Cartcontext";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { isloading, cartdata } = useContext(CartContext);
  const session = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white/70 backdrop-blur-md shadow sticky top-0 z-50 p-3">
      <div className="container mx-auto flex justify-between items-center py-2">

        <h1 className="text-2xl font-bold">
          <Link href="/">ShopMart</Link>
        </h1>


        <div className="hidden md:flex space-x-4">
          <Link href="/products" className="text-base hover:text-blue-600">
            Products
          </Link>
          <Link href="/categories" className="text-base hover:text-blue-600">
            Categories
          </Link>
          <Link href="/brands" className="text-base hover:text-blue-600">
            Brands
          </Link>
          <Link href="/subcategories" className="text-base hover:text-blue-600">
            Subcategories
          </Link>
        </div>


        <div className="flex items-center gap-3">
          {session.status === "authenticated" && (
            <span className="text-sm ms-3 text-blue-500 font-bold">{session.data?.user.name}</span>
          )}


          <DropdownMenu>
            <DropdownMenuTrigger className="outline-none cursor-pointer">
              <UserIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />

              {session.status === "authenticated" ? (
                <>
                  <Link href="/profile">
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                  </Link>
                  <DropdownMenuItem
                    onClick={() => signOut({ callbackUrl: "/" })}
                  >
                    Logout
                  </DropdownMenuItem>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <DropdownMenuItem>Login</DropdownMenuItem>
                  </Link>
                  <Link href="/register">
                    <DropdownMenuItem>Register</DropdownMenuItem>
                  </Link>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>


          {session.status === "authenticated" && (
            <>
              <Link href="/wichlist" className="p-2 relative">
                <HeartIcon className="text-red-500" />
              </Link>

              <Link href="/cart" className="p-2 relative">
                <ShoppingCartIcon />
                <Badge className="h-4 min-w-3 rounded-full p-1 absolute -top-1 -right-1 flex items-center justify-center">
                  {isloading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    cartdata?.numOfCartItems
                  )}
                </Badge>
              </Link>
            </>
          )}


          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>


      {mobileMenuOpen && (
        <div className="flex flex-col gap-2 md:hidden bg-white shadow rounded-lg p-4">
          <Link
            href="/products"
            className="hover:text-blue-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            href="/categories"
            className="hover:text-blue-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Categories
          </Link>
          <Link
            href="/brands"
            className="hover:text-blue-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Brands
          </Link>
          <Link
            href="/subcategories"
            className="hover:text-blue-600"
            onClick={() => setMobileMenuOpen(false)}
          >
            Subcategories
          </Link>
        </div>
      )}
    </nav>
  );
}
