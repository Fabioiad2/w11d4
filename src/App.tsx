import { Route, Routes } from 'react-router'
import './App.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import DetailNews from './pages/DetailNews'

function App() {

  return (
      <>
        <Routes>
            <Route path='' element={<Layout/>}>
                  <Route index element={<Home/>}/>
                  <Route path='/news/:newsid' element={<DetailNews/>}/>
            </Route>
        </Routes>
      </>
  )
}

export default App
