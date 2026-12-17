import { useSelector } from "react-redux"
import type { RootState } from "../types"
import { Col, Row } from "react-bootstrap"
import { Link } from "react-router"
import type { NewsItem } from "../types"
import NewsCard from "../components/Card"

const Salvati = (): React.JSX.Element => {
    const salvate: NewsItem[] = useSelector((state: RootState) => state.salvate)

    return (
        <>
            <h2 className="page-title">News salvate</h2>
            <p className="page-subtitle">I tuoi articoli preferiti.</p>
            {salvate.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-emoji">🔖</div>
                    <h5>Nessuna news salvata</h5>
                    <p>
                        Vai alla{" "}
                        <Link to="/">Home</Link> e salva le tue news preferite!
                    </p>
                </div>
            ) : (
                <Row>
                    {salvate.map((n) => (
                        <Col key={n.id} sm={12} md={6} lg={4} className="mb-3">
                            <NewsCard {...n} />
                        </Col>
                    ))}
                </Row>
            )}
        </>
    )
}

export default Salvati