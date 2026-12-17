  export interface NewsItem {
       id: number
       title: string
       url: string
       summary: string
       published_at: string
   }

   export interface RootState {
       salvate: NewsItem[]
   }
   