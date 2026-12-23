import React, { useState } from 'react';
import ProductFilter from './ProductFilter.component.jsx';
import Product from './Product.component.jsx';

const ProductList = ({ products, onAdd }) => {
    const [searchText, setSearchText] = useState('');

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <div className="product-list" style={{ width: '60%' }}>
            <h2>Super boutique de peluches kawaï</h2>
            <ProductFilter onSearchChange={setSearchText} />
            {filteredProducts.map(product => (
                <Product key={product.id} product={product} onAdd={onAdd} />
            ))}

            {filteredProducts.length === 0 && (
                <p style={{ color: 'gray', fontStyle: 'italic', marginTop: '20px' }}>
                    Aucun produit ne correspond à "{searchText}".
                </p>
            )}
        </div>
    );
};

export default ProductList;