import { useGetNewsQuery } from "../redux/newsApi"
import NewsCard from "../components/Card";
import { Col, Row } from "react-bootstrap";

const Home = ()=>{
    const query = useGetNewsQuery()
    const news = query?.data ?? []

    console.log(news);
    
    return <>
        <h4>home</h4>
        <Row>
        {news.map(n=>{
            return (
                <Col sm={12} md={6} lg={4}>
                <NewsCard id={n.id} key={n.id} url={n.url} title={n.title} summary={n.summary} published_at={n.published_at}/>
                </Col>
            )
        })}
        </Row>
        
    </>
}
export default Home