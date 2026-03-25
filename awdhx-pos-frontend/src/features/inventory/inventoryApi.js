import { baseApi } from '@/services/baseApi';

export const inventoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllInventoryByBranch: builder.query({
      query: (branchId) => `/api/inventories/branch/${branchId}`,
      providesTags: ['Inventory'],
    }),
    getInventoryById: builder.query({
      query: (id) => `/api/inventories/${id}`,
      providesTags: ['Inventory'],
    }),
    getInventoryByProductAndBranch: builder.query({
      query: ({ productId, branchId }) =>
        `/api/inventories/product/${productId}/branch/${branchId}`,
      providesTags: ['Inventory'],
    }),
    createInventory: builder.mutation({
      query: (data) => ({
        url: '/api/inventories',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Inventory'],
    }),
    updateInventory: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/api/inventories/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Inventory'],
    }),
    deleteInventory: builder.mutation({
      query: (id) => ({
        url: `/api/inventories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Inventory'],
    }),
  }),
});

export const {
  useGetAllInventoryByBranchQuery,
  useGetInventoryByIdQuery,
  useGetInventoryByProductAndBranchQuery,
  useCreateInventoryMutation,
  useUpdateInventoryMutation,
  useDeleteInventoryMutation,
} = inventoryApi;
