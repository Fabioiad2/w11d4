import { Container } from "react-bootstrap"
import { Outlet } from "react-router"
import Navigation from "./Navigation"

const Layout = ()=>{
    return <>
    <Navigation/>
    <Container className="py-3">
        <Outlet/>
    </Container>
    </>
}
export default Layout