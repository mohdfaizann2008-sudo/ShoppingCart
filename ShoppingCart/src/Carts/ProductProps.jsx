import "./ProductProp.css";
const ProductProp = (props) => {
    return (
        <li className="cards">

            <div className="Parent">
                <div className="image">
            <img src={props.curElem.image} alt={props.curElem.name} />
            </div>
            
            <div className="text">
           <h2 className="product-title">{props.curElem.name}</h2>
           <div className="smallData">
            <div className="product-meta">
                <p className="product-price">₹{props.curElem.price.toLocaleString("en-IN")}</p>
                <p>{props.curElem.category} / {props.curElem.type}</p>
            </div>
            <button
                className="add-button"
                type="button"
                onClick={() => props.onAddToCart(props.curElem)}
            >
                Add to cart
            </button>
            </div>
            </div>
        </div>
        </li>
    )
}
export default ProductProp;