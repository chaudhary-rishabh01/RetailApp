import { useState } from "react";
import Header from './Components/Header';
import ProductList from './Components/ProductList';
import Cart from './Components/Cart';
// import './App.css'
export default function App(){
  const [totalAmt,setAmt]=useState(0);
  const [cart, setCart]=useState([]);
  const [Search, setSearch] = useState("");
  const products = [{
    id : 1,
    name: "Laptop",
    price: 25000,
    image: "https://th.bing.com/th/id/OIP.q9X92-JsfSRUr80NNc30zQHaE8?w=248&h=180&c=7&r=0&o=7&cb=defcache2&dpr=1.3&pid=1.7&rm=3&defcache=1"
  },
  {
    id: 2,
    name: "Mobile",
    price: 10000,
    image: "https://th.bing.com/th/id/OIP.xqc_ayfNrr9iuWxx0Xn28wAAAA?w=204&h=306&c=7&r=0&o=7&cb=defcache2&dpr=1.3&pid=1.7&rm=3&defcache=1"
  },
  {
    id: 3,
    name: "Headphone",
    price: 15000,
    image: "https://th.bing.com/th/id/OIP.JA8YTHyXaMNDHgjabg-7EAHaIO?w=174&h=193&c=7&r=0&o=7&cb=defcache2&dpr=1.3&pid=1.7&rm=3&defcache=1"
  }
];

function addToCart(product){
  setCart([...cart, product]);
  setAmt(totalAmt+product.price);
}

function removeFromCart(index){
  setCart((prevCart)=>prevCart.filter((_,i)=>i!=index));
  setAmt(totalAmt-cart[index].price);
}
  return(
    <div>
      <Header cartCount={cart.length} Search={Search} setSearch={setSearch}/>
      <ProductList products={products.filter((p)=>p.name.toLowerCase().includes(Search.trim().toLowerCase()))} addToCart={addToCart}/>
      <Cart totalAmt={totalAmt} cart={cart} removeFromCart={removeFromCart}/>
    </div>
  );
}