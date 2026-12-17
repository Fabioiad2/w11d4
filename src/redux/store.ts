import { configureStore } from "@reduxjs/toolkit";
import salvate from "./slicenewsalvate";
import NewsApi from "./newsApi";

export const store = configureStore({
    reducer: {
        [NewsApi.reducerPath]: NewsApi.reducer,
        salvate:salvate
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(NewsApi.middleware),
})