import { baseApi } from '@/services/baseApi';

export const storeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllStores: builder.query({
      query: () => '/api/store',
      providesTags: ['Stores'],
    }),
    getStoreById: builder.query({
      query: (id) => `/api/store/${id}`,
      providesTags: ['Stores'],
    }),
    getStoreByAdmin: builder.query({
      query: () => '/api/store/admin',
      providesTags: ['Stores'],
    }),
    getStoreByEmployee: builder.query({
      query: () => '/api/store/employee',
      providesTags: ['Stores'],
    }),
    createStore: builder.mutation({
      query: (data) => ({
        url: '/api/store',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Stores'],
    }),
    updateStore: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/api/store/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Stores'],
    }),
    moderateStore: builder.mutation({
      query: ({ id, status }) => ({
        url: `/api/store/${id}/moderate`,
        method: 'PUT',
        body: JSON.stringify(status),
        headers: {
          'Content-Type': 'application/json',
        },
      }),
      invalidatesTags: ['Stores'],
    }),
    deleteStore: builder.mutation({
      query: (id) => ({
        url: `/api/store/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Stores'],
    }),
  }),
});

export const {
  useGetAllStoresQuery,
  useGetStoreByIdQuery,
  useGetStoreByAdminQuery,
  useGetStoreByEmployeeQuery,
  useCreateStoreMutation,
  useUpdateStoreMutation,
  useModerateStoreMutation,
  useDeleteStoreMutation,
} = storeApi;
