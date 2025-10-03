import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-white text-gray-800">
            
            <div className="text-center py-10 border-b">
                <h2 className="text-3xl font-semibold mb-6">
                    Subscribe For Updates
                </h2>
                <div className="flex justify-center">
                    <div className="flex items-center bg-white border rounded-full shadow-md overflow-hidden w-[90%] sm:w-[60%] md:w-[40%]">
                        <input
                            type="email"
                            placeholder="Enter Your Email"
                            className="flex-1 px-5 py-3 outline-none text-gray-700"
                        />
                        <button className="bg-gradient-to-r from-orange-400 to-orange-600 text-white px-6 py-3 rounded-full font-medium hover:scale-105 transition">
                            SUBSCRIBE
                        </button>
                    </div>
                </div>
            </div>

            
            <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 text-center sm:text-left py-10">
                
                <div>
                    <h3 className="text-xl font-semibold mb-4">Shop</h3>
                    <p className="text-gray-600">
                        This is a great site for everything around, see the best products in each category they are giving you.
                    </p>
                </div>

                
                <div>
                    <h3 className="text-xl font-semibold mb-4">QUICK LINKS</h3>
                    <ul className="space-y-2">
                        <li><Link href="/" className="hover:text-orange-500">Home</Link ></li>
                        <li><Link href="/products" className="hover:text-orange-500">Product</Link ></li>
                        <li><Link href="/categories" className="hover:text-orange-500">Categories</Link ></li>
                        <li><Link href="/brands" className="hover:text-orange-500">Brand</Link ></li>
                        <li><Link href="/subcategories" className="hover:text-orange-500">Subcategories</Link ></li>
                        <li><Link href="/wichlist" className="hover:text-orange-500">Wishlist</Link ></li>
                    </ul>
                </div>
                
                <div className="flex flex-col items-center sm:items-start">

                    <h3 className="text-lg font-semibold mb-5">Social Network</h3>

                    <div className="flex gap-3">
                        <a
                            href="#"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
                        >
                            <i className="fab fa-facebook-f"></i>
                        </a>

                        <a
                            href="#"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white hover:opacity-80 transition"
                        >
                            <i className="fab fa-instagram"></i>
                        </a>

                        <a
                            href="#"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 text-white hover:bg-sky-500 transition"
                        >
                            <i className="fab fa-twitter"></i>
                        </a>

                        <a
                            href="#"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white hover:bg-red-700 transition"
                        >
                            <i className="fab fa-youtube"></i>
                        </a>

                    </div>
                </div>

            </div>

            
            <div className="bg-black text-gray-300 text-center py-4 text-sm">
                © {new Date().getFullYear()} ShopMart. All rights reserved.
            </div>
        </footer>
    );
}



