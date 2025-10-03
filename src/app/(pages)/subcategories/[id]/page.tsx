
import { SubcategoryI, SingleSubcategoryResponseI } from '@/intefaces/subcategory';
import { GetSubcategoryAction } from '../_action/getsubcategory.action';
import { GetCategorySubcategoriesAction } from '../_action/getcategorysubcategories.action';
import Link from 'next/link';

interface SubcategoryDetailPageProps {
  params: {
    id: string;
  };
}

export default async function SubcategoryDetailPage({ params }: SubcategoryDetailPageProps) {
  const { ok, data } = await GetSubcategoryAction(params.id);

  if (!ok) {
    return (
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-red-600 mb-3">Error Loading Subcategory</h1>
          <p className="text-gray-600 text-sm sm:text-base">{data?.message || 'Something went wrong'}</p>
          <Link
            href="/subcategories"
            className="inline-block mt-4 bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Back to Subcategories
          </Link>
        </div>
      </div>
    );
  }

  const subcategoryData = data as SingleSubcategoryResponseI;
  const subcategory = subcategoryData.data;

  const { ok: relatedOk, data: relatedData } = await GetCategorySubcategoriesAction(subcategory.category);
  const relatedSubcategories = relatedOk && relatedData ? (relatedData as any).data || [] : [];

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      
      <nav className="mb-4 sm:mb-6">
        <ol className="flex flex-wrap items-center space-x-2 text-xs sm:text-sm text-gray-500">
          <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
          <li>/</li>
          <li><Link href="/subcategories" className="hover:text-blue-600">Subcategories</Link></li>
          <li>/</li>
          <li className="text-gray-800 font-medium">{subcategory.name}</li>
        </ol>
      </nav>

      
      <div className="bg-white rounded-xl shadow-md p-6 sm:p-8 mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start mb-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4 sm:mb-0 sm:mr-6">
            <span className="text-3xl sm:text-4xl">📁</span>
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1">{subcategory.name}</h1>
            <p className="text-gray-600 text-sm mb-1">Slug: {subcategory.slug}</p>
            <p className="text-xs sm:text-sm text-gray-500">
              Created: {new Date(subcategory.createdAt).toLocaleDateString()}
            </p>
            <p className="text-xs sm:text-sm text-gray-500">
              Last Updated: {new Date(subcategory.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3">Subcategory Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div>
              <span className="font-medium text-gray-600">ID:</span>
              <span className="ml-1 text-gray-800 break-all">{subcategory._id}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Category ID:</span>
              <span className="ml-1 text-gray-800 break-all">{subcategory.category}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Version:</span>
              <span className="ml-1 text-gray-800">{subcategory.__v || 0}</span>
            </div>
          </div>
        </div>
      </div>

      
      {relatedSubcategories.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h2 className="text-lg sm:text-2xl font-bold text-gray-800 mb-4">Related Subcategories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {relatedSubcategories
              .filter((related: SubcategoryI) => related._id !== subcategory._id)
              .slice(0, 8)
              .map((related: SubcategoryI) => (
                <Link
                  key={related._id}
                  href={`/subcategories/${related._id}`}
                  className="group"
                >
                  <div className="bg-gray-50 rounded-lg p-3 sm:p-4 hover:bg-gray-100 transition">
                    <div className="text-center">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-200 transition">
                        <span className="text-base sm:text-lg">📁</span>
                      </div>
                      <h3 className="text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition">
                        {related.name}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-gray-500 mt-1">
                        {related.slug}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      )}

      
      <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/subcategories"
          className="bg-gray-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-gray-700 transition"
        >
          Back to All Subcategories
        </Link>
        <Link
          href="/products"
          className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          View Products
        </Link>
      </div>
    </div>
  );
}
