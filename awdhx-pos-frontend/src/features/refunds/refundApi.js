import { baseApi } from '@/services/baseApi';

export const refundApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createRefund: builder.mutation({
      query: (data) => ({
        url: '/api/refunds',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Refunds'],
    }),
    getAllRefunds: builder.query({
      query: () => '/api/refunds',
      providesTags: ['Refunds'],
    }),
    getRefundById: builder.query({
      query: (id) => `/api/refunds/${id}`,
      providesTags: ['Refunds'],
    }),
    getRefundsByCashier: builder.query({
      query: (cashierId) => `/api/refunds/cashier/${cashierId}`,
      providesTags: ['Refunds'],
    }),
    getRefundsByBranch: builder.query({
      query: (branchId) => `/api/refunds/branch/${branchId}`,
      providesTags: ['Refunds'],
    }),
    getRefundsByShift: builder.query({
      query: (shiftId) => `/api/refunds/shift/${shiftId}`,
      providesTags: ['Refunds'],
    }),
    deleteRefund: builder.mutation({
      query: (id) => ({
        url: `/api/refunds/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Refunds'],
    }),
  }),
});

export const {
  useCreateRefundMutation,
  useGetAllRefundsQuery,
  useGetRefundByIdQuery,
  useGetRefundsByCashierQuery,
  useGetRefundsByBranchQuery,
  useGetRefundsByShiftQuery,
  useDeleteRefundMutation,
} = refundApi;
