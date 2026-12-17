import { useSelector, useDispatch } from "react-redux";
import "./style.css";
const Cart = () => {
    const cart = useSelector(state => state.xyz.cart);
    console.log("before return", cart);

    return (
        <>
            <h3>Carts Component</h3>
            <p>Itel added in cart {cart.length}</p>
            {
                cart.map(product => {
                    return (
                        <div key={product.id} className="card">
                            <h4>{product.title}</h4>
                            <p>
                                <img src={product.image} alt={product.title} width="200" /> <br />
                                {product.price}
                            </p>
                            <p>
                                <button onClick={() => dispatch(addToCart(product))}>remove from cart</button>
                            </p>

                        </div>
                    )
                })
            }

        </>
    )
};
export default Cart;