import React from 'react';
import AddToCart from './AddToCart.component.jsx';

const Product = ({ product, onAdd }) => {
    const imagePath = require(`../data/${product.image}`);
    return (
        <div className="product-card" style={{ border: '1px solid #ccc', margin: '10px', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '80px', height: '80px', objectFit: 'contain' }}
                />
                <div>
                    <h3 style={{ margin: '0 0 5px 0' }}>{product.name}</h3>
                    <p style={{ margin: '0 0 5px 0', fontSize: '0.9em', color: '#555' }}>{product.description}</p>
                    <p style={{ margin: '0', fontSize: '0.9em' }}>Poids : {product.weight}g | En stock : {product.stock}</p>
                </div>
            </div>

            <div style={{ textAlign: 'right', minWidth: '100px' }}>
                <p style={{ margin: '0 0 10px 0', fontSize: '1.2em' }}><strong>{product.price} €</strong></p>
                <AddToCart product={product} onAdd={onAdd} />
            </div>
        </div>
    );
};

export default Product;