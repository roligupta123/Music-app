import Home from "./pages/Home"
import Like from "./pages/Like"
import Playlist from "./pages/Playlist"
import Search from "./pages/Search"
import { BrowserRouter,Routes,Route } from "react-router-dom"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/search' element={<Search />}></Route>
        <Route path='/playlist' element={<Playlist />}></Route>
        <Route path='/like' element={<Like />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App