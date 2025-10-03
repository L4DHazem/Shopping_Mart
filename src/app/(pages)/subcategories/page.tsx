
import { SubcategoryI, SubcategoryResponseI } from '@/intefaces/subcategory';
import { GetSubcategoriesAction } from './_action/getsubcategories.action';
import Link from 'next/link';

export default async function SubcategoriesPage() {
  const { ok, data } = await GetSubcategoriesAction();

  if (!ok) {
    return (
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-red-600 mb-3">Error Loading Subcategories</h1>
          <p className="text-gray-600 text-sm sm:text-base">{data?.message || 'Something went wrong'}</p>
        </div>
      </div>
    );
  }

  const subcategoriesData = data as SubcategoryResponseI;
  const subcategories = subcategoriesData.data || [];

  if (subcategories.length === 0) {
    return (
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Subcategories</h1>
          <div className="bg-gray-100 rounded-lg p-6 sm:p-8">
            <div className="text-5xl sm:text-6xl mb-4">📂</div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">No Subcategories Found</h2>
            <p className="text-gray-600 text-sm sm:text-base">There are no subcategories available at the moment</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1">Subcategories</h1>
        <p className="text-gray-600 text-sm sm:text-base">
          Browse through {subcategories.length} subcategories
        </p>
        <p className="text-xs sm:text-sm text-gray-500">
          Page {subcategoriesData.metadata.currentPage} of {subcategoriesData.metadata.numberOfPages}
        </p>
      </div>

      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {subcategories.map((subcategory: SubcategoryI) => (
          <Link
            key={subcategory._id}
            href={`/subcategories/${subcategory._id}`}
            className="group"
          >
            <div className="bg-white rounded-xl shadow hover:shadow-md transition p-4 sm:p-6 border border-gray-200 hover:border-blue-300">
              <div className="text-center">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:bg-blue-200 transition-colors">
                  <span className="text-xl sm:text-2xl">📁</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
                  {subcategory.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mb-1">
                  {subcategory.slug}
                </p>
                <p className="text-xs text-gray-400">
                  {new Date(subcategory.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      
      {subcategoriesData.metadata.numberOfPages > 1 && (
        <div className="mt-6 sm:mt-8 flex justify-center">
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: subcategoriesData.metadata.numberOfPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm font-medium ${
                  page === subcategoriesData.metadata.currentPage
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


