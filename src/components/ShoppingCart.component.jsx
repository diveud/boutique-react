import React from 'react';
import ProductInCart from './ProductInCart.component.jsx';
import TotalCart from './TotalCart.component.jsx';

const ShoppingCart = ({ cart, onUpdate, onRemove, onSetQuantity }) => {
    return (
        <div className="shopping-cart" style={{ width: '35%' }}>
            <h2>Panier</h2>

            {cart.length === 0 ? (
                <p style={{ fontStyle: 'italic', color: 'gray' }}>Le panier est vide.</p>
            ) : (
                cart.map(item => (
                    <ProductInCart
                        key={item.id}
                        item={item}
                        onUpdate={onUpdate}
                        onRemove={onRemove}
                        onSetQuantity={onSetQuantity}
                    />
                ))
            )}

            <TotalCart cart={cart} />
        </div>
    );
};

export default ShoppingCart;