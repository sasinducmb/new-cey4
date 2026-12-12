import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const orderApi = createApi({
  reducerPath: 'orderApi',
  // Cookies are sent so the server can attach signed-in users to their orders
  // and show them their full order details.
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_BACKEND_URL,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    createOrder: builder.mutation({
      query: (order) => ({
        url: '/order/orders',
        method: 'POST',
        body: order,
      }),
    }),
    createPaymentSession: builder.mutation({
      query: (data) => ({
        url: '/order/payment',
        method: 'POST',
        body: data, // Send the entire data object
      }),
    }),
    getCategory: builder.query({
      query: () => "sales/getCategories",
      
    }),
    getOrderById: builder.query({
      query: (orderId) => `/order/getoneorder/${orderId}`, 
    }),
  }),
});

export const { useCreateOrderMutation ,useCreatePaymentSessionMutation,useGetCategoryQuery,useGetOrderByIdQuery} = orderApi;
