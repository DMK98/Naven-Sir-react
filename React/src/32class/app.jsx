import Home from "./home ";
import Products from "./products";
import Cart from "./cart";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const App = () => {


    return (
        <>
            <Router>
                <h2>23 Sep Redux | Part 1 & 2</h2>
                <h2>Shopping cart App</h2>
                <hr />
                <Link to="/">home</Link> &nbsp;&nbsp;&nbsp;&nbsp;
                <Link to="/products">Products</Link> &nbsp;&nbsp;&nbsp;&nbsp;
                <Link to="/cart">Cart</Link> &nbsp;&nbsp;&nbsp;&nbsp;
                <hr />


                <Routes>
                    <Route  path="/" element={<Home/>}/>
                    <Route  path="/products" element={<Products/>}/>
                    <Route  path="/cart" element={<Cart/>}/>
                </Routes>
            </Router>

        </>
    )
};

export { App }