import React, {useEffect, useState} from 'react';
import ProductList from './ProductList.component.jsx';
import ShoppingCart from './ShoppingCart.component.jsx';
import "../assets/style/app.css"
import productsData from '../data/products'

const App = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        setProducts(productsData);
    }, []);

    const handleAddToCart = (productToAdd) => {
        // gestion stock
        setProducts(prevProducts => prevProducts.map(p =>
            p.id === productToAdd.id ? { ...p, stock: p.stock - 1 } : p
        ));

        // gestionpanier
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === productToAdd.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === productToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...productToAdd, quantity: 1 }];
        });
    };

    const handleUpdateQuantity = (itemToUpdate, delta) => {
        // vérification stock
        const productInStore = products.find(p => p.id === itemToUpdate.id);
        if (delta === 1 && productInStore.stock === 0) return; // Sécurité

        //stock boutique
        setProducts(prev => prev.map(p =>
            p.id === itemToUpdate.id ? { ...p, stock: p.stock - delta } : p
        ));

        // MAJ du panier
        setCart(prev => {
            const newQuantity = itemToUpdate.quantity + delta;
            if (newQuantity === 0) {
                return prev.filter(p => p.id !== itemToUpdate.id);
            }
            return prev.map(p =>
                p.id === itemToUpdate.id ? { ...p, quantity: newQuantity } : p
            );
        });
    };

    const handleRemove = (itemToRemove) => {
        setProducts(prev => prev.map(p =>
            p.id === itemToRemove.id ? { ...p, stock: p.stock + itemToRemove.quantity } : p
        ));
        setCart(prev => prev.filter(p => p.id !== itemToRemove.id));
    };

    // saisie clavier
    const handleSetQuantity = (itemToUpdate, newQuantity) => {
        let parsed = parseInt(newQuantity, 10);

        if (isNaN(parsed) || parsed < 1) {
            parsed = 1;
        }

        const productInStore = products.find(p => p.id === itemToUpdate.id);
        const delta = parsed - itemToUpdate.quantity;

        if (delta > 0 && delta > productInStore.stock) {
            parsed = itemToUpdate.quantity + productInStore.stock;
        }

        const finalDelta = parsed - itemToUpdate.quantity;

        setProducts(prev => prev.map(p =>
            p.id === itemToUpdate.id ? { ...p, stock: p.stock - finalDelta } : p
        ));

        setCart(prev => prev.map(p =>
            p.id === itemToUpdate.id ? { ...p, quantity: parsed } : p
        ));
    };
    return (
        <div className="app-container">
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start' }}>
                <ProductList products={products} onAdd={handleAddToCart} />
                <ShoppingCart cart={cart} onUpdate={handleUpdateQuantity} onRemove={handleRemove} onSetQuantity={handleSetQuantity} />
            </div>
        </div>
    );
};
export default App;