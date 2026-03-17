import {useDispatch, useSelector} from "react-redux";
import {removeItem, setCartItem} from "../redux/cartSlice";

export default function Cart(){
    const dispatch = useDispatch();
    const {cartItems} = useSelector((store) => store.cart);

    const addQty = (item) => {
        const cartTemItems = cartItems.map((cartItem) => {
            if (item.id === cartItem.id) {
                return {
                    ...cartItem,
                    qty: cartItem.qty ? cartItem.qty + 1 : 2
                };
            }
            return cartItem;
        });
        dispatch(setCartItem(cartTemItems));
    };

    const removeQty = (item) => {
        const cartTemItems = cartItems.map((cartItem) => {
            if(item.id === cartItem.id){
                return {...cartItem, qty: cartItem.qty > 1 ? cartItem.qty - 1 : 1}
            }
            return cartItem;
        })
        dispatch(setCartItem(cartTemItems));
    }

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>

            {cartItems.map((item) => {
                return (
                    <div className="cart-item" key={item.id}>
                        <img src={item.images[0]} alt={item.title} />

                        <div className="cart-details">
                            <h4>{item.title}</h4>
                            <p>₹{item.price}</p>

                            <div className="qty">
                                <button onClick={() => removeQty(item)}>-</button>
                                <span>{ item.qty ? item.qty : 1}</span>
                                <button onClick={() => addQty(item)}>+</button>
                            </div>
                        </div>

                        <button onClick={() => dispatch(removeItem(item))} className="remove-btn">Remove</button>
                    </div>
                )
            })}

            <div className="cart-summary">
                <h3>Total: ₹{cartItems.reduce((sum, item) => item?.qty ? sum + item.price * item.qty :  sum+item.price, 0).toFixed(2)}</h3>
                <button className="checkout-btn">Checkout</button>
            </div>
        </div>
    );
}
