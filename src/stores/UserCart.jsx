
import React from 'react'
import { useCart } from './context/CartContext'
import Navbar from './components/Navbar';

const UserCart = () => {
    const { cartItems, addToCart, removeFromCart } = useCart()

    const totalPrice = cartItems.reduce((total, item) => total + parseFloat(item.price.replace('$', '')), 0)
    const totalItems = cartItems.length

    return (
        <>
            <Navbar />
            <div className="cart-page">
                <h1 className='cart-title'>Your Shopping Cart</h1>

                {cartItems.length === 0 ? (
                    <div className='empty-cart'>
                        <div className="empty-cart-icon">🛒</div>
                        <h2>Your Cart is Empty</h2>
                        <p>Looks like you haven't added any items to your cart yet.</p>
                        <a href="/" className="continue-shopping-btn">Continue Shopping</a>
                    </div>
                ) : (
                    <div className="cart-content">
                        <div className="cart-items">
                            {cartItems.map((item, index) => (
                                <div className='cart-item' key={index}>
                                    <div className="cart-item-image">
                                        <img src={item.image} alt={item.model} />
                                    </div>
                                    <div className="cart-item-details">
                                        <h3 className="item-name">{item.company} {item.model}</h3>
                                        <p className="item-description">{item.description}</p>
                                        <div className="item-price">
                                            <span className="price">${item.price}</span>
                                        </div>
                                    </div>
                                    <div className="cart-item-actions">
                                        <button
                                            className='remove-btn'
                                            onClick={() => removeFromCart(item)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="cart-summary">
                            <h3>Order Summary</h3>
                            <div className="summary-item">
                                <span>Items ({totalItems})</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="summary-item">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="summary-item">
                                <span>Tax</span>
                                <span>${(totalPrice * 0.08).toFixed(2)}</span>
                            </div>
                            <div className="summary-total">
                                <span>Total</span>
                                <span>${(totalPrice * 1.08).toFixed(2)}</span>
                            </div>
                            <button className="checkout-btn">Proceed to Checkout</button>
                            <a href="/" className="continue-shopping-link">Continue Shopping</a>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default UserCart