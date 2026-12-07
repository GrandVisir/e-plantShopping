import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {

    // Retrieve cart items from the global Redux store
    const cart = useSelector(state => state.cart.items);

    // Initialize the Redux dispatch function
    const dispatch = useDispatch();

    // Calculate total amount for all products in the cart
    const calculateTotalAmount = () => {
        let total = 0;

        cart.forEach(item => {
            const quantity = item.quantity;
            const cost = parseFloat(item.cost.substring(1));

            total += quantity * cost;
        });

        return total;
    };

    // Return to the product listing page
    const handleContinueShopping = (e) => {
        onContinueShopping(e);
    };

    // Checkout functionality will be implemented in the future
    const handleCheckoutShopping = (e) => {
        alert('Functionality to be added for future reference');
    };

    // Increase the quantity of a selected item by one
    const handleIncrement = (item) => {
        const existingItem = cart.find(
            cartItem => cartItem.name === item.name
        );
    
        if (existingItem) {
            dispatch(updateQuantity({
                name: existingItem.name,
                quantity: existingItem.quantity + 1
            }));
        } else {
            dispatch(addItem(item));
        }
    };

    // Decrease the quantity or remove the item if it reaches zero
    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({
                name: item.name,
                quantity: item.quantity - 1
            }));
        } else {
            dispatch(removeItem(item.name));
        }
    };

    // Remove the selected item completely from the cart
    const handleRemove = (item) => {
        dispatch(removeItem(item.name));
    };

    // Calculate the subtotal of an individual plant type
    const calculateTotalCost = (item) => {
        return item.quantity * parseFloat(item.cost.substring(1));
    };

    return (
        <div className="cart-container">

            <h2 style={{ color: 'black' }}>
                Total Cart Amount: ${calculateTotalAmount().toFixed(2)}
            </h2>

            <div>
                {cart.map(item => (
                    <div className="cart-item" key={item.name}>

                        <img
                            className="cart-item-image"
                            src={item.image}
                            alt={item.name}
                        />

                        <div className="cart-item-details">

                            <div className="cart-item-name">
                                {item.name}
                            </div>

                            <div className="cart-item-cost">
                                {item.cost}
                            </div>

                            <div className="cart-item-quantity">

                                <button
                                    type="button"
                                    className="cart-item-button cart-item-button-dec"
                                    onClick={() => handleDecrement(item)}
                                    aria-label={`Decrease ${item.name} quantity`}
                                >
                                    -
                                </button>

                                <span className="cart-item-quantity-value">
                                    {item.quantity}
                                </span>

                                <button
                                    type="button"
                                    className="cart-item-button cart-item-button-inc"
                                    onClick={() => handleIncrement(item)}
                                    aria-label={`Increase ${item.name} quantity`}
                                >
                                    +
                                </button>

                            </div>

                            <div className="cart-item-total">
                                Total: ${calculateTotalCost(item).toFixed(2)}
                            </div>

                            <button
                                type="button"
                                className="cart-item-delete"
                                onClick={() => handleRemove(item)}
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                ))}
            </div>

            <div
                style={{ marginTop: '20px', color: 'black' }}
                className="total_cart_amount"
            ></div>

            <div className="continue_shopping_btn">

                <button
                    type="button"
                    className="get-started-button"
                    onClick={handleContinueShopping}
                >
                    Continue Shopping
                </button>

                <br />

                <button
                    type="button"
                    className="get-started-button1"
                    onClick={handleCheckoutShopping}
                >
                    Checkout
                </button>

            </div>
        </div>
    );
};

export default CartItem;


