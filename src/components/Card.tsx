import { Card, CardBody } from "react-bootstrap"
import type { NewsItem } from "../types"

const NewsCard = ({title,url,summary,published_at}: Omit<NewsItem, "id">): React.JSX.Element =>{
    return <> <Card>
        <CardBody>
            <h4>{title}</h4>
            <a href={url}>Vai all'articolo</a>
            <p>{summary}</p>
            <p>{published_at}</p>
        </CardBody>
    </Card>
    </>
}
export default NewsCard