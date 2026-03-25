import { baseApi } from "@/services/baseApi";

export const branchApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBranchesByStore: builder.query({
      query: (storeId) => `/api/branches/store/${storeId}`,
         headers: {
          'Content-Type': 'application/json',
        },
      providesTags: ["Branches"],
    }),
    getBranchById: builder.query({
      query: (id) => `/api/branches/${id}`,
         headers: {
          'Content-Type': 'application/json',
        },
      providesTags: ["Branches"],
    }),
    createBranch: builder.mutation({
      query: (data) => ({
        url: "/api/branches",
        method: "POST",
           headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      }),
      invalidatesTags: ["Branches"],
    }),
    updateBranch: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/api/branches/${id}`,
        method: "PUT",
           headers: {
          'Content-Type': 'application/json',
        },
        body: data,
      }),
      invalidatesTags: ["Branches"],
    }),
    deleteBranch: builder.mutation({
      query: (id) => ({
        url: `/api/branches/${id}`,
           headers: {
          'Content-Type': 'application/json',
        },
        method: "DELETE",
      }),
      invalidatesTags: ["Branches"],
    }),
  }),
});

export const {
  useGetBranchesByStoreQuery,
  useGetBranchByIdQuery,
  useCreateBranchMutation,
  useUpdateBranchMutation,
  useDeleteBranchMutation,
} = branchApi;
