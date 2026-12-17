import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { NewsItem } from "../types";

const NewsApi = createApi({
    reducerPath:"newsapi",
    baseQuery:  fetchBaseQuery({
        baseUrl:"https://api.spaceflightnewsapi.net/v4/",
    }),
    endpoints: (builder)=>({
        getNews: builder.query<NewsItem[],void>({
            query: ()=> "blog",
            transformResponse: (data: { results: NewsItem[] }) => data.results
        })
    })
})
export const { useGetNewsQuery } = NewsApi
export default NewsApi