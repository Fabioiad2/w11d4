import { configureStore } from "@reduxjs/toolkit";
import salvate from "./slicenewsalvate";
import NewsApi from "./newsApi";

export const store = configureStore({
    reducer: {
        salvate,
        [NewsApi.reducerPath]: NewsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(NewsApi.middleware),
})