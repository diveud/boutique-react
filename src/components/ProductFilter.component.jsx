import React from 'react';

// On récupère la fonction envoyée par le parent
const ProductFilter = ({ onSearchChange }) => {
    return (
        <div className="product-filter" style={{ marginBottom: '20px' }}>
            <input
                type="text"
                placeholder="Filtrer les produits..."
                onChange={(e) => onSearchChange(e.target.value)}
                style={{ padding: '8px', width: '100%', maxWidth: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
        </div>
    );
};

export default ProductFilter;