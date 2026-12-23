import React from 'react';

const ProductInCart = ({ item, onUpdate, onRemove, onSetQuantity }) => {
    const imagePath = require(`../data/${item.image}`);
    const trash = require('../assets/images/poubelle.jpg');
    const trashImg = trash.default;
    return (
        <div style={{ borderBottom: '1px solid #eee', padding: '10px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '40%' }}>
                <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '40px', height: '40px', objectFit: 'contain' }}
                />
                <span style={{ fontSize: '0.9em' }}>{item.name}</span>
            </div>


            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>

                <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) => onSetQuantity(item, e.target.value)}
                    style={{ width: '40px', textAlign: 'center', border: '1px solid #ccc', borderRadius: '4px' }}
                />
            </div>


            <div style={{ width: '25%', textAlign: 'right', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>{item.price * item.quantity} €</strong>
                <button
                    onClick={() => onRemove(item)}
                    style={{ cursor: 'pointer', background: 'none', border: 'none', color: 'red', fontSize: '1.2em' }}
                >
                    <img
                        src={trashImg}
                        alt="Supprimer"
                        style={{ width: '20px', height: '20px' }}
                    />
                </button>
            </div>
        </div>
    );
};

export default ProductInCart;