import { useSelector, useDispatch } from "react-Redux";
import { useEffect } from "react";
import { fetchProductsFromApi } from "./productsSlice";
import { addToCart } from "./cartSlice";
import "./style.css";

const Products = () => {
    const products = useSelector(state => state.abc.products);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProductsFromApi());
    }, []);
    return (
        <>
            <h3>products Component</h3>
            <h3>Showing products from API</h3>
            <p>some </p>
            {
                products.map(product=>{
                    return(
                        <div key={product.id} className="card">
                            <h4>{product.title}</h4>
                            <p>
                                <img src={product.image} alt={product.title} width="200" /> <br />
                                {product.price}
                            </p>
                            <p>
                                <button onClick={()=>dispatch(addToCart(product))}>Add to cart</button>
                            </p>

                        </div>
                    )
                })
            }
        </>
    )
};
export default Products