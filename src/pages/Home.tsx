import { useGetNewsQuery } from "../redux/newsApi"
import NewsCard from "../components/Card";

const Home = ()=>{
    const query = useGetNewsQuery()
    const news = query?.data ?? []

    console.log(news);
    
    return <>
        <h4>home</h4>
        {news.map(n=>{
            return (
                 <NewsCard key={n.id} url={n.url} title={n.title} summary={n.summary} published_at={n.published_at}/>
            )
        })}
        
    </>
}
export default Home