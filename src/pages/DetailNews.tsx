import { useParams } from "react-router"

const DetailNews = ()=>{
    const {newsid} = useParams()
    return <>
    {newsid}
    </>
}

export default DetailNews