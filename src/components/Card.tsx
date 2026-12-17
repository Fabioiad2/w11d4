import { Button, Card, CardBody } from "react-bootstrap"
import type { NewsItem } from "../types"
import { Link } from "react-router"

const NewsCard = ({id, title,url,summary,published_at}:NewsItem): React.JSX.Element =>{
    return <> <Card>
        <CardBody>
            <h4>{title}</h4>
            <p>{summary}</p>
            <p>{published_at}</p>
            <Button>
            <a className="text-light" href={url}>Vai all'articolo</a>
            </Button>
            <Button>
                <Link  className="text-light" to={`/news/${id}`}>Vai al dettaglio</Link>
                </Button>
        </CardBody>
    </Card>
    </>
}
export default NewsCard