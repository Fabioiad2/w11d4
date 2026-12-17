import { useGetNewsQuery } from "../redux/newsApi"
import NewsCard from "../components/Card";
import { Button, Col, Row } from "react-bootstrap";
import { useState } from "react";

const Home = () => {
    const { data } = useGetNewsQuery()
    const [searchparams, setSearchParams] = useState('')
    const [applied, setApplied] = useState('')

    // filtro applicato solo al click su "Cerca"
    const news = (data ?? []).filter(n =>
        n.title.toLowerCase().includes(applied.toLowerCase())
    )

    const onSearch = () => setApplied(searchparams)

    return <>
        <h4>home</h4>
        <Row>
            <input onChange={(e) => setSearchParams(e.target.value)} />
            <Button onClick={onSearch}>Cerca</Button>
            {news.map(n => (
                <Col key={n.id} sm={12} md={6} lg={4}>
                    <NewsCard id={n.id} url={n.url} title={n.title} summary={n.summary} published_at={n.published_at} />
                </Col>
            ))}
        </Row>
    </>
}

export default Home