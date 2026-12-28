import { FaShoppingBag } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import "./Navbar.css"



const Navbar = (props) => {
    return (
        <>
            <div className="nav">
                <div className="nav-topic">
                    <h2 className="topic"><FaShoppingBag className="icon" /><span>SHOPPING CART</span></h2>
                    <div className="nav-links">
                        <button
                            className="trolly"
                            type="button"
                            aria-label={`Cart, ${props.cartItems.length} item${props.cartItems.length === 1 ? "" : "s"}`}
                            onClick={props.onOpenCart}
                        >
                            <FaShoppingCart />
                            {props.cartItems.length > 0 && (
                                <span className="cart-count">{props.cartItems.length}</span>
                            )}
                        </button>
                    </div>
                </div>
                {props.showFilters && <div className="section2">
                    <input 
                      className="input" 
                      type="text" 
                      placeholder="Search Products..." 
                      value={props.search}
                      onChange={(e) => props.setSearch(e.target.value)}
                    />
                    <select
                      value={props.category}
                      onChange={(e) => props.setCategory(e.target.value)}
                    >
                        <option value="All">All</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Watch">Watch</option>
                        <option value="Shoes">Shoes</option>
                        <option value="Shirt">Shirt</option>
                    </select>

                    <select
                      className="sell"
                      value={props.sortOrder}
                      onChange={(e) => props.setSortOrder(e.target.value)}
                    >
                        <option value="">Sort by</option>
                        <option value="price-asc">Price: low to high</option>
                        <option value="price-desc">Price: high to low</option>
                    </select>
                </div>}
            </div>
        </>
    )
}
export default Navbar;