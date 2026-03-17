import './App.css'
import Header from "./app/Header";
import Product from "./app/Product";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Cart from "./app/Cart";

function App() {

  return (
    <>
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path={'/'} element={<Product />} />
                <Route path={'/cart'} element={<Cart />} />
            </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
