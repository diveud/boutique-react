import React from 'react';

const TotalCart = ({ cart }) => {
    // Calcul panier
    const total = cart.reduce((somme, item) => somme + (item.price * item.quantity), 0);

    return (
        <div style={{ backgroundColor: '#f9ca24', padding: '15px', marginTop: '20px', textAlign: 'center', fontWeight: 'bold' }}>
            Total commande : {total} €
        </div>
    );
};

export default TotalCart;