import { CategoryI, CategoryResponseI } from '@/intefaces/category';
import { GetCategoriesAction } from './_action/getcategories.action';
import { GetCategorySubcategoriesAction } from '../subcategories/_action/getcategorysubcategories.action';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from "@/components/ui/card";

export default async function CategoriesPage() {
  const { ok, data } = await GetCategoriesAction();

  if (!ok) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Categories</h1>
          <p className="text-gray-600">{data?.message || 'Something went wrong'}</p>
        </div>
      </div>
    );
  }

  const categoriesData = data as CategoryResponseI;
  const categories = categoriesData.data || [];

  if (categories.length === 0) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Categories</h1>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-6xl mb-4">📂</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">No Categories Found</h2>
            <p className="text-gray-600 mb-4">There are no categories available at the moment</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Categories</h1>
        <p className="text-gray-600">Browse through {categories.length} categories</p>
        {categoriesData.metadata && (
          <p className="text-sm text-gray-500">
            Page {categoriesData.metadata.currentPage} of {categoriesData.metadata.numberOfPages}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {categories.map((category: CategoryI) => (
          <Link key={category._id} href={`/categories/${category._id}`} className="group">
            <Card className="cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-300 border border-gray-200 hover:border-blue-300">
              <CardContent className="flex flex-col items-center p-6">
                <div className="relative w-full h-32 mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-semibold text-center text-gray-800 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {category.slug}
                </p>
                {category.createdAt && (
                  <p className="text-xs text-gray-400 mt-2">
                    Created: {new Date(category.createdAt).toLocaleDateString()}
                  </p>
                )}
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

    
      {categoriesData.metadata && categoriesData.metadata.numberOfPages > 1 && (
        <div className="mt-8 flex justify-center">
          <div className="flex space-x-2">
            {Array.from({ length: categoriesData.metadata.numberOfPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`px-3 py-2 rounded-md text-sm font-medium ${
                  page === categoriesData.metadata.currentPage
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

