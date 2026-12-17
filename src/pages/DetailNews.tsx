import { useParams } from "react-router"
import { useGetNewsIdQuery } from "../redux/newsApi"
import NewsCard from "../components/Card"
import { useDispatch } from "react-redux"
import { Button } from "react-bootstrap"
import { elimina } from "../redux/slicenewsalvate"

const DetailNews = () => {
    const { newsid } = useParams()
    const dispatch = useDispatch()
    if (!newsid) return null

    const { data: news, isLoading } = useGetNewsIdQuery(newsid)

    return (
        <>
            {isLoading && <p>Caricamento...</p>}
            {news && (
                <>
                    <NewsCard
                        key={news.id}
                        id={news.id}
                        title={news.title}
                        url={news.url}
                        summary={news.summary}
                        published_at={news.published_at}
                    />
                    <Button variant="outline-danger" onClick={() => dispatch(elimina(news))}>
                        Rimuovi dai preferiti
                    </Button>

                </>
            )}
        </>
    )
}

export default DetailNews