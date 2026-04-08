export default function Cart({totalAmt,cart,removeFromCart}){
    return(
        <div className="Cart">
            <h2>Your Cart: </h2>
            {cart.map((element,index)=>(
                <div key={index}>
                    <span>{element.name}</span>
                    <button onClick={()=>removeFromCart(index)}>Remove</button>
                </div>
            ))}
            <h3>Total cart Amount: {totalAmt}</h3>
        </div>
    )
}