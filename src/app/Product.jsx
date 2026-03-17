import {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {getAllProducts} from "../redux/productSlice";
import {addItem, removeItem} from "../redux/cartSlice";

const Product = () => {
    const dispatch = useDispatch();
    const {product} = useSelector((store) => store.product);
    const { cartItems } = useSelector((store) => store.cart)

    console.log('Product List-----', product);
    console.log('cartItems List-----', cartItems);

    useEffect(() => {
        dispatch(getAllProducts());
    }, [])

    return (
        <section className="products">
            {product.map((item, index) => {
                return (
                    <div key={index} className="product-card">
                        <img src={item.thumbnail} alt="product" />
                        <h3>{item.title}</h3>
                        <p className="price">₹{item.price}</p>
                        {cartItems.find(cartItem => cartItem.id === item.id ) ?
                            // <button className={'btn-disable'} disabled>Added in Cart</button>
                            <button className={'remove-btn'} onClick={() => dispatch(removeItem(item))}>Remove Item</button>
                            :
                            <button onClick={() => dispatch(addItem(item))}>Add to Cart</button>
                        }
                    </div>
                )
            })}
        </section>
    )
}

export default Product;