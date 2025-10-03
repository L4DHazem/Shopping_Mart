import { CategoryI, SingleCategoryResponseI } from '@/intefaces/category';
import { GetCategoryAction } from '../_action/getcategory.action';
import { GetCategoryProductsAction } from '../_action/getcategoryproducts.action';
import { GetCategorySubcategoriesAction } from '../../subcategories/_action/getcategorysubcategories.action';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CategoryDetailPageProps {
  params: {
    id: string;
  };
}

export default async function CategoryDetailPage({ params }: CategoryDetailPageProps) {
  const { ok, data } = await GetCategoryAction(params.id);

  if (!ok) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Category</h1>
          <p className="text-gray-600">{data?.message || 'Something went wrong'}</p>
          <Link 
            href="/categories" 
            className="inline-block mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Categories
          </Link>
        </div>
      </div>
    );
  }

  const categoryData = data as SingleCategoryResponseI;
  const category = categoryData.data;

  
  const { ok: productsOk, data: productsData } = await GetCategoryProductsAction(params.id);
  const products = productsOk && productsData ? (productsData as any).data || [] : [];

  
  const { ok: subcategoriesOk, data: subcategoriesData } = await GetCategorySubcategoriesAction(params.id);
  const subcategories = subcategoriesOk && subcategoriesData ? (subcategoriesData as any).data || [] : [];

  return (
    <div className="container mx-auto py-8">
      
      <nav className="mb-6">
        <ol className="flex items-center space-x-2 text-sm text-gray-500">
          <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
          <li>/</li>
          <li><Link href="/categories" className="hover:text-blue-600">Categories</Link></li>
          <li>/</li>
          <li className="text-gray-800 font-medium">{category.name}</li>
        </ol>
      </nav>

      
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex items-center mb-6">
          <div className="relative w-32 h-32 rounded-lg overflow-hidden mr-6">
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{category.name}</h1>
            <p className="text-gray-600 mb-2">Slug: {category.slug}</p>
            {category.createdAt && (
              <p className="text-sm text-gray-500">
                Created: {new Date(category.createdAt).toLocaleDateString()}
              </p>
            )}
            {category.updatedAt && (
              <p className="text-sm text-gray-500">
                Last Updated: {new Date(category.updatedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Category Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600">ID:</span>
              <span className="ml-2 text-gray-800">{category._id}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Version:</span>
              <span className="ml-2 text-gray-800">{category.__v || 0}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Products:</span>
              <span className="ml-2 text-gray-800">{products.length}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Subcategories:</span>
              <span className="ml-2 text-gray-800">{subcategories.length}</span>
            </div>
          </div>
        </div>
      </div>

      
      {subcategories.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Subcategories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {subcategories.map((subcategory: any) => (
              <Link
                key={subcategory._id}
                href={`/subcategories/${subcategory._id}`}
                className="group"
              >
                <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-200 transition-colors">
                      <span className="text-lg">📁</span>
                    </div>
                    <h3 className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {subcategory.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {subcategory.slug}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      
      {products.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Products in this Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.slice(0, 8).map((product: any) => (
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
                    <p className="text-lg font-bold text-blue-600 mt-2">
                      {product.price} EGP
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          {products.length > 8 && (
            <div className="text-center mt-4">
              <Link 
                href={`/products?category=${params.id}`}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                View all {products.length} products →
              </Link>
            </div>
          )}
        </div>
      )}

      
      <div className="mt-8 flex justify-center space-x-4">
        <Link 
          href="/categories" 
          className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
        >
          Back to All Categories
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


