import { useGetNewsQuery } from "../redux/newsApi"
import NewsCard from "../components/Card"
import { Button, Col, InputGroup, Row, Spinner } from "react-bootstrap"
import { useState } from "react";

const Home = () => {
    const { data, isLoading } = useGetNewsQuery()
    const [searchparams, setSearchParams] = useState('')
    const [applied, setApplied] = useState('')

    // filtro applicato solo al click su "Cerca"
    const news = (data ?? []).filter(n =>
        n.title.toLowerCase().includes(applied.toLowerCase())
    )

    const onSearch = () => setApplied(searchparams)

    return (
        <>
            <h2 className="page-title">Ultime notizie</h2>
            <p className="page-subtitle">Scopri e salva gli articoli più recenti.</p>

            <form className="search-bar mb-4" onSubmit={(e) => { e.preventDefault(); onSearch() }}>
                <InputGroup>
                    <Button variant="outline-secondary" onClick={onSearch} aria-label="Cerca">
                        🔍
                    </Button>
                    <input
                        className="form-control"
                        placeholder="Cerca per titolo..."
                        value={searchparams}
                        onChange={(e) => setSearchParams(e.target.value)}
                    />
                </InputGroup>
            </form>

            {isLoading && (
                <div className="text-center py-5">
                    <Spinner animation="border" role="status">
                        <span className="visually-hidden">Caricamento...</span>
                    </Spinner>
                </div>
            )}

            {!isLoading && news.length === 0 && (
                <p className="text-muted text-center py-4">Nessuna notizia trovata.</p>
            )}

            <Row>
                {news.map(n => (
                    <Col key={n.id} sm={12} md={6} lg={4}>
                        <NewsCard id={n.id} url={n.url} title={n.title} summary={n.summary} published_at={n.published_at} />
                    </Col>
                ))}
            </Row>
        </>
    )
}

export default Home