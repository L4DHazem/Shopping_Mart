import { BrandI, BrandResponseI } from '@/intefaces/brand';
import { GetBrandsAction } from './_action/getbrands.action';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from "@/components/ui/card";

export default async function BrandsPage() {
  const { ok, data } = await GetBrandsAction();

  if (!ok) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Brands</h1>
          <p className="text-gray-600">{data?.message || 'Something went wrong'}</p>
        </div>
      </div>
    );
  }

  const brandsData = data as BrandResponseI;
  const brands = brandsData.data || [];

  if (brands.length === 0) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Brands</h1>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-6xl mb-4">🏷️</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">No Brands Found</h2>
            <p className="text-gray-600 mb-4">There are no brands available at the moment</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Brands</h1>
        <p className="text-gray-600">Discover products from {brands.length} top brands</p>
        {brandsData.metadata && (
          <p className="text-sm text-gray-500">
            Page {brandsData.metadata.currentPage} of {brandsData.metadata.numberOfPages}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {brands.map((brand: BrandI) => (
          <Link key={brand._id} href={`/brands/${brand._id}`} className="group">
            <Card className="cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-300 border border-gray-200 hover:border-blue-300">
              <CardContent className="flex flex-col items-center p-6">
                <div className="relative w-full h-24 mb-4 overflow-hidden rounded-lg bg-gray-50 flex items-center justify-center">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    width={80}
                    height={80}
                    className="object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-semibold text-center text-gray-800 group-hover:text-blue-600 transition-colors">
                  {brand.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {brand.slug}
                </p>
                <p className="text-xs text-gray-400 mt-2">
                  Since {new Date(brand.createdAt).getFullYear()}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      
      {brandsData.metadata && brandsData.metadata.numberOfPages > 1 && (
        <div className="mt-8 flex justify-center">
          <div className="flex space-x-2">
            {Array.from({ length: brandsData.metadata.numberOfPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  page === brandsData.metadata.currentPage
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}