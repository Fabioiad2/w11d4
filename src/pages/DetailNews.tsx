import { useParams } from "react-router"
import { useGetNewsIdQuery } from "../redux/newsApi"
import NewsCard from "../components/Card"

const DetailNews = () => {
    const { newsid } = useParams()
    if (!newsid) return null

    const { data: news, isLoading } = useGetNewsIdQuery(newsid)

    return (
        <>
            {isLoading && <p>Caricamento...</p>}
            {news && (
                <NewsCard
                    key={news.id}
                    id={news.id}
                    title={news.title}
                    url={news.url}
                    summary={news.summary}
                    published_at={news.published_at}
                />
            )}
        </>
    )
}

export default DetailNews