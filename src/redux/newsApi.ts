import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { NewsItem } from "../types";

const NewsApi = createApi({
    reducerPath:"newsapi",
    baseQuery:  fetchBaseQuery({
        baseUrl:"https://api.spaceflightnewsapi.net/v4/",
    }),
    endpoints: (builder)=>({
        getNews: builder.query<NewsItem[],void>({
            query: ()=> "blogs",
            transformResponse: (data: { results: NewsItem[] }) => data.results
        }),
        getNewsId: builder.query<NewsItem, string>({
            query: (id) => `blogs/${id}`,
        }),
    })
})
export const { useGetNewsQuery, useGetNewsIdQuery } = NewsApi
export default NewsApi