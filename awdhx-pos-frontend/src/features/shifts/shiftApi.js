import { baseApi } from '@/services/baseApi';

export const shiftApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    startShift: builder.mutation({
      query: ({ cashierId, branchId }) => ({
        url: `/api/shift-reports/start?cashierId=${cashierId}&branchId=${branchId}`,
        method: 'POST',
      }),
      invalidatesTags: ['Shifts'],
    }),
    endShift: builder.mutation({
      query: (shiftReportId) => ({
        url: `/api/shift-reports/end/${shiftReportId}`,
        method: 'POST',
      }),
      invalidatesTags: ['Shifts'],
    }),
    getShiftById: builder.query({
      query: (id) => `/api/shift-reports/${id}`,
      providesTags: ['Shifts'],
    }),
    getAllShiftReports: builder.query({
      query: () => '/api/shift-reports',
      providesTags: ['Shifts'],
    }),
    getShiftsByBranch: builder.query({
      query: (branchId) => `/api/shift-reports/branch/${branchId}`,
      providesTags: ['Shifts'],
    }),
    getShiftsByCashier: builder.query({
      query: (cashierId) => `/api/shift-reports/cashier/${cashierId}`,
      providesTags: ['Shifts'],
    }),
    getCurrentShift: builder.query({
      query: (cashierId) => `/api/shift-reports/current?cashierId=${cashierId}`,
      providesTags: ['Shifts'],
    }),
  }),
});

export const {
  useStartShiftMutation,
  useEndShiftMutation,
  useGetShiftByIdQuery,
  useGetAllShiftReportsQuery,
  useGetShiftsByBranchQuery,
  useGetShiftsByCashierQuery,
  useGetCurrentShiftQuery,
} = shiftApi;
