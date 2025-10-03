
import { GetWishlistAction } from './_action/getwishlist.action';
import { RemoveFromWishlistAction } from './_action/removefromwishlist.action';
import WishlistCard from '@/components/WishlistCard/WishlistCard';

export default async function WishlistPage() {
  const { ok, data } = await GetWishlistAction();


  if (!ok) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">wrong download data</h1>
          <p className="text-gray-600">{data?.message || 'somthing went wrong'}</p>
          <p className="text-sm text-gray-500 mt-2">Status: {ok ? 'Success' : 'Failed'}</p>
        </div>
      </div>
    );
  }


  let wishlistItems = [];

  if (data && typeof data === 'object') {

    if (Array.isArray(data)) {
      wishlistItems = data.filter((item: any) => item && item._id && item.product);
    }

    else if (data.data && Array.isArray(data.data)) {
      wishlistItems = data.data
        .filter((item: any) => item && (item._id || item.id))
        .map((item: any) => {

          if (!item.product && item.id) {
            return {
              _id: item._id || item.id,
              product: item,
              user: item.user || '',
              createdAt: item.createdAt || '',
              updatedAt: item.updatedAt || ''
            };
          }

          return item;
        });
    }

    else if (data.results && Array.isArray(data.results)) {
      wishlistItems = data.results.filter((item: any) => item && item._id && item.product);
    }

    else if (data.items && Array.isArray(data.items)) {
      wishlistItems = data.items.filter((item: any) => item && item._id && item.product);
    }

    else {
      for (const key in data) {
        if (Array.isArray(data[key])) {
          wishlistItems = data[key].filter((item: any) => item && item._id && item.product);
          break;
        }
      }
    }
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="container mx-auto py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">wichlist</h1>
          <div className="bg-gray-100 rounded-lg p-8">
            <div className="text-6xl mb-4">💔</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">wichlist is empty</h2>
            <p className="text-gray-600 mb-4">you didn't add any product to wichlist yet</p>
            <a
              href="/products"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              browse products
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">wichlist</h1>
        <p className="text-gray-600">  {wishlistItems.length} products in wichlist</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {wishlistItems.map((item: any) => (
          <WishlistCard
            key={item._id}
            wishlistItem={item}
            onRemove={async (productId: string) => {
              'use server';
              return await RemoveFromWishlistAction(productId);
            }}
          />
        ))}
      </div>
    </div>
  );
}