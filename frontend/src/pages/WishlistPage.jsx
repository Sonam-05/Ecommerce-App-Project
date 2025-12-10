import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWishlist } from '../store/slices/wishlistSlice';
import ProductCard from '../components/ProductCard';
import './WishlistPage.css';

const WishlistPage = () => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state.wishlist);

    const handleRemove = (productId) => {
        dispatch(removeFromWishlist(productId));
    };

    return (
        <div className="wishlist-page">
            <div className="container">
                <h1>My Wishlist</h1>

                {products.length === 0 ? (
                    <div className="empty-wishlist">
                        <p>Your wishlist is empty</p>
                    </div>
                ) : (
                    <div className="products-grid">
                        {products.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WishlistPage;
