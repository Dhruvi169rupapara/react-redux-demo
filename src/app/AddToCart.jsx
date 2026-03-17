import {useSelector} from "react-redux";
import {Link} from 'react-router-dom'

const AddToCart = () => {
    const { cartItems } = useSelector((store) => store.cart)

    console.log('cartItem----------', cartItems);

    return (
        <div className="cart">
            <Link to={'/cart'}>
                <i className="fa-solid fa-cart-shopping"></i>
                <span className="cart-count">{cartItems?.length ? cartItems.length : 0}</span>
            </Link>
        </div>
    )
}

export default AddToCart;