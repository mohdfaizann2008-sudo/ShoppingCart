import "./Cards.css"
const Card = (props) => {
    return (
        <li className="cards">
            <div >
            <img src={props.curElem.image } alt={props.curElem.name} width="40%" height="50%" />
            <h2>Product: {props.curElem.name}</h2>  
            <h2>Price: ₹{props.curElem.price}</h2>
            <h2>Category:{props.curElem.category}</h2>
            <h2>Gender:{props.curElem.gender}</h2>
        </div>
        </li>
    )
}
export default Card;