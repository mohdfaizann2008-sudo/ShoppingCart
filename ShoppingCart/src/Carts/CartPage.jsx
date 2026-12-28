import "./CartPage.css";

const CartPage = ({ cartItems, onContinueShopping }) => {
    const cartTotal = cartItems.reduce((total, item) => total + item.price, 0);

    return (
        <main className="cart-page">
            <h1>Your Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <p className="cart-page-empty">Your cart is empty.</p>
            ) : (
                <>
                    <ul className="cart-page-items">
                        {cartItems.map((item, index) => (
                            <li className="cart-page-item" key={`${item.id}-${index}`}>
                                <div>
                                    <h2>{item.name}</h2>
                                    <p>{item.category} / {item.type}</p>
                                </div>
                                <strong>₹{item.price.toLocaleString("en-IN")}</strong>
                            </li>
                        ))}
                    </ul>
                    <p className="cart-page-total">
                        <strong>Total</strong>
                        <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                    </p>
                </>
            )}
            <button className="continue-shopping" type="button" onClick={onContinueShopping}>
                Continue shopping
            </button>
        </main>
    );
};

export default CartPage;
