import React from 'react';

const AddToCart = ({ product, onAdd }) => {
    const addToCart = require('../assets/images/panier.jpg')
    const addToCartImg = addToCart.default;
    const handleClick = () => {
        if (product.stock > 0) {
            onAdd(product);
        }
    };
    return (
        <div className="add-to-cart">
            <button onClick={handleClick} disabled={product.stock === 0}>
                <img
                    src={addToCartImg}
                    alt="Ajouter au panier"
                    style={{ width: '24px', height: '24px' }}
                />
            </button>
        </div>
    );
};

export default AddToCart;