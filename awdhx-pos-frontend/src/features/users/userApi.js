import { baseApi } from '@/services/baseApi';

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserProfile: builder.query({
      query: () => '/api/user/profile',
      providesTags: ['Users'],
    }),
    getUserById: builder.query({
      query: (id) => `/api/user/${id}`,
      providesTags: ['Users'],
    }),

    // --- FETCH EMPLOYEES ---
    getStoreEmployees: builder.query({
      query: (storeId) => `/api/employees/store/${storeId}`,
      providesTags: ['Users'],
       headers: {
          'Content-Type': 'application/json',
        },
    }),
    getBranchEmployees: builder.query({
      query: (branchId) => `/api/employees/branch/${branchId}`,
      headers: {
          'Content-Type': 'application/json',
      },
      providesTags: ['Users'],
    }),

    // --- CREATE EMPLOYEES ---
    createStoreEmployee: builder.mutation({
      query: ({ storeId, ...employee }) => ({
        url: `/api/employees/store/${storeId}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: employee, // Sends fullName, email, password, role
      }),
      invalidatesTags:['Users'],
    }),
    createBranchEmployee: builder.mutation({
      query: ({ branchId, ...employee }) => ({
        url: `/api/employees/branch/${branchId}`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: employee, 
      }),
      invalidatesTags: ['Users'],
    }),

    // --- UPDATE & DELETE ---
    updateEmployee: builder.mutation({
      query: ({ id, ...employee }) => ({
        url: `/api/employees/${id}`,
        method: 'PUT',
        body: employee,
      }),
      invalidatesTags: ['Users'],
    }),
    deleteEmployee: builder.mutation({
      query: (id) => ({
        url: `/api/employees/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Users'],
    }),
  }),
});

export const {
  useGetUserProfileQuery,
  useGetUserByIdQuery,
  useGetStoreEmployeesQuery,
  useGetBranchEmployeesQuery,
  useCreateStoreEmployeeMutation,
  useCreateBranchEmployeeMutation,
  useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,
} = userApi;