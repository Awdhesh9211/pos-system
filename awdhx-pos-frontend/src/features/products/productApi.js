import { baseApi } from '@/services/baseApi';

export const productApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProductsByStore: builder.query({
      query: (storeId) => `/api/products/store/${storeId}`,
      providesTags: ['Products'],
    }),
    searchProducts: builder.query({
      query: ({ storeId, keyword }) =>
        `/api/products/store/${storeId}/search?keyword=${encodeURIComponent(keyword)}`,
      providesTags: ['Products'],
    }),
    createProduct: builder.mutation({
      query: (productData) => ({
        url: '/api/products',
        method: 'POST',
        body: productData,
      }),
      invalidatesTags: ['Products'],
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/api/products/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Products'],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/api/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Products'],
    }),
  }),
});

export const {
  useGetProductsByStoreQuery,
  useSearchProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;
