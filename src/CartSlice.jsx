import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
    name: 'cart',

    initialState: {
        items: [], // Initialize items as an empty array
    },

    reducers: {
        // Add a new item to the cart or increase its quantity
        addItem: (state, action) => {
            const { name, image, cost } = action.payload;

            // Check if the item already exists in the cart
            const existingItem = state.items.find(
                item => item.name === name
            );

            if (existingItem) {
                // Increase the quantity of the existing item
                existingItem.quantity++;
            } else {
                // Add a new item with an initial quantity of 1
                state.items.push({
                    name,
                    image,
                    cost,
                    quantity: 1
                });
            }
        },

        // Remove an item from the cart based on its name
        removeItem: (state, action) => {
            state.items = state.items.filter(
                item => item.name !== action.payload
            );
        },

        // Update the quantity of an existing item
        updateQuantity: (state, action) => {
            const { name, quantity } = action.payload;

            // Find the item that matches the provided name
            const itemToUpdate = state.items.find(
                item => item.name === name
            );

            if (itemToUpdate) {
                // Update the item with the new quantity
                itemToUpdate.quantity = quantity;
            }
        },
    },
});

// Export action creators for use in React components
export const {
    addItem,
    removeItem,
    updateQuantity
} = CartSlice.actions;

// Export the reducer for use in the Redux store
export default CartSlice.reducer;
