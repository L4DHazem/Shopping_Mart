
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


export default async function HomePage() {

  const response = await fetch("https://ecommerce.routemisr.com/api/v1/products");
  const { data: products } = await response.json();

  return <>

    <div className="container mx-auto">

      <section className="relative bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-6 sm:p-10 mt-6 shadow-lg flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Text Section */}
        <div className="space-y-4 max-w-lg text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl font-bold">
            Best Product in One Place
          </h1>
          <p className="text-base sm:text-lg opacity-90">
          Shop the latest deals and get exclusive discounts
          </p>
          <Link href="/products">
            <Button className="bg-white text-black hover:bg-gray-200 text-sm sm:text-base px-4 py-2">
              Shopping Now
            </Button>
          </Link>
        </div>

        {/* Image Section */}
        <div className="flex justify-center md:justify-end">
          <Image
            src="/images/black-friday-elements-assortment_23-2149074075.jpg"
            alt="Shopping"
            width={400}
            height={400}
            className="rounded-xl w-52 sm:w-72 md:w-[400px] object-cover"
          />
        </div>
      </section>


      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-5 text-center sm:text-left">Our Top Product</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.slice(0, 8).map((product: any) => (
            <Card key={product.id} className="hover:shadow-xl transition">
              <CardHeader>
                <Image
                  src={product.imageCover}
                  alt={product.title}
                  width={300}
                  height={200}
                  className="rounded-lg"
                />
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg">{product.title.split(" ", 2)}</CardTitle>
                <p className="text-gray-600">{product.price} EGP</p>
                <Link href={`/products/${product.id}`}>
                  <Button className="mt-3 w-full cursor-pointer">Show Product</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  </>
}

