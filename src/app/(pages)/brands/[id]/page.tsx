import { BrandI, SingleBrandResponseI } from '@/intefaces/brand';
import { GetBrandAction } from '../_action/getbrand.action';
import { GetBrandProductsAction } from '../_action/getbrandproducts.action';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from "@/components/ui/card";

interface BrandDetailPageProps {
  params: {
    id: string;
  };
}

export default async function BrandDetailPage({ params }: BrandDetailPageProps) {
  const { ok, data } = await GetBrandAction(params.id);

  if (!ok) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Brand</h1>
          <p className="text-gray-600">{data?.message || 'Something went wrong'}</p>
          <Link 
            href="/brands" 
            className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Brands
          </Link>
        </div>
      </div>
    );
  }

  const brandData = data as SingleBrandResponseI;
  const brand = brandData.data;

  
  const { ok: productsOk, data: productsData } = await GetBrandProductsAction(params.id);
  const products = productsOk && productsData ? (productsData as any).data || [] : [];

  return (
    <div className="container mx-auto py-8">
      
      <nav className="mb-6">
        <ol className="flex items-center space-x-2 text-sm text-gray-500">
          <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
          <li>/</li>
          <li><Link href="/brands" className="hover:text-blue-600">Brands</Link></li>
          <li>/</li>
          <li className="text-gray-800 font-medium">{brand.name}</li>
        </ol>
      </nav>

      
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex items-center mb-6">
          <div className="relative w-32 h-32 rounded-lg overflow-hidden mr-6 bg-gray-50 flex items-center justify-center">
            <Image
              src={brand.image}
              alt={brand.name}
              width={120}
              height={120}
              className="object-contain"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{brand.name}</h1>
            <p className="text-gray-600 mb-2">Slug: {brand.slug}</p>
            <p className="text-sm text-gray-500">
              Founded: {new Date(brand.createdAt).getFullYear()}
            </p>
            <p className="text-sm text-gray-500">
              Last Updated: {new Date(brand.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Brand Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600">ID:</span>
              <span className="ml-2 text-gray-800">{brand._id}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Version:</span>
              <span className="ml-2 text-gray-800">{brand.__v || 0}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Products Available:</span>
              <span className="ml-2 text-gray-800">{products.length}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Established:</span>
              <span className="ml-2 text-gray-800">{new Date(brand.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      
      {products.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Products by {brand.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.slice(0, 12).map((product: any) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group"
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="relative w-full h-32 mb-3 overflow-hidden rounded-lg">
                      <Image
                        src={product.imageCover}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {product.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {product.category?.name}
                    </p>
                    <p className="text-lg font-bold text-blue-600 mt-2">
                      {product.price} EGP
                    </p>
                    <div className="flex items-center mt-2">
                      <div className="flex text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-xs text-gray-500 ml-1">
                        {product.ratingsAverage || 0}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          {products.length > 12 && (
            <div className="text-center mt-4">
              <Link 
                href={`/products?brand=${params.id}`}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                View all {products.length} products from {brand.name} →
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">No Products Found</h2>
          <p className="text-gray-600 mb-4">
            There are currently no products available from {brand.name}
          </p>
          <Link 
            href="/products" 
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse All Products
          </Link>
        </div>
      )}

      
      <div className="mt-8 flex justify-center space-x-4">
        <Link 
          href="/brands" 
          className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          Back to All Brands
        </Link>
        <Link 
          href="/products" 
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          View All Products
        </Link>
      </div>
    </div>
  );
}
