import { Button, Card } from "react-bootstrap"
import type { NewsItem } from "../types"
import { Link } from "react-router"
import { useDispatch, useSelector } from "react-redux"
import { addSalvato } from "../redux/slicenewsalvate"
import type { RootState } from "../types"

const formatDate = (iso: string): string => {
    const d = new Date(iso)
    if (isNaN(d.getTime())) return iso
    return d.toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" })
}

const NewsCard = ({ id, title, url, summary, published_at }: NewsItem): React.JSX.Element => {
    const dispatch = useDispatch()
    const isSaved = useSelector((state: RootState) =>
        state.salvate.some((n) => n.id === id)
    )

    return (
        <Card className="news-card mb-3">
            <Card.Body>
                <h4 className="card-title mb-2">{title}</h4>
                <p className="news-summary flex-grow-1">{summary}</p>
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="badge rounded-pill text-bg-secondary news-date">
                        🕒 {formatDate(published_at)}
                    </span>
                </div>
                <div className="news-actions">
                    <Button variant="primary" href={url} target="_blank" rel="noopener noreferrer">
                        Vai all'articolo
                    </Button>
                    <Link className="btn btn-outline-secondary" to={`/news/${id}`}>
                        Vai al dettaglio
                    </Link>
                    {isSaved ? (
                        <Button variant="success" disabled>
                            ✓ Salvata
                        </Button>
                    ) : (
                        <Button
                            variant="outline-success"
                            onClick={() => dispatch(addSalvato({ id, title, url, summary, published_at }))}
                        >
                            ♡ Salva
                        </Button>
                    )}
                   
                </div>
            </Card.Body>
        </Card>
    )
}

export default NewsCard