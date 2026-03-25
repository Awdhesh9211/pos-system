import { baseApi } from '@/services/baseApi';

export const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createOrder: builder.mutation({
      query: (orderData) => ({
        url: '/api/orders',
        method: 'POST',
        body: orderData,
      }),
      invalidatesTags: ['Orders'],
    }),
    getOrderById: builder.query({
      query: (id) => `/api/orders/${id}`,
      providesTags: ['Orders'],
    }),
    getOrdersByBranch: builder.query({
      query: ({ branchId, ...params }) => {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([k, v]) => {
          if (v !== undefined && v !== null && v !== '') searchParams.append(k, v);
        });
        const qs = searchParams.toString();
        return `/api/orders/branch/${branchId}${qs ? `?${qs}` : ''}`;
      },
      providesTags: ['Orders'],
    }),
    getOrdersByCashier: builder.query({
      query: (cashierId) => `/api/orders/cashier/${cashierId}`,
      providesTags: ['Orders'],
    }),
    getOrdersByCustomer: builder.query({
      query: (customerId) => `/api/orders/customer/${customerId}`,
      providesTags: ['Orders'],
    }),
    getTodayOrdersByBranch: builder.query({
      query: (branchId) => `/api/orders/branch/${branchId}/today`,
      providesTags: ['Orders'],
    }),
    getRecentOrdersByBranch: builder.query({
      query: (branchId) => `/api/orders/branch/${branchId}/recent`,
      providesTags: ['Orders'],
    }),
    deleteOrder: builder.mutation({
      query: (id) => ({
        url: `/api/orders/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Orders'],
    }),
  }),
});

export const {
  useCreateOrderMutation,
  useGetOrderByIdQuery,
  useGetOrdersByBranchQuery,
  useGetOrdersByCashierQuery,
  useGetOrdersByCustomerQuery,
  useGetTodayOrdersByBranchQuery,
  useGetRecentOrdersByBranchQuery,
  useDeleteOrderMutation,
} = orderApi;
