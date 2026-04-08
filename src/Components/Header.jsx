export default function Header({cartCount, Search, setSearch}){
    return(
        <>
        <div className="Header">
            <img src="https://th.bing.com/th/id/OIP.EA5GmXwNb5ToICgL_C4_ZQHaHa?w=233&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" alt="Web-logo" ></img>
            <input type="text" placeholder="Search Items" value={Search} onChange={(e)=>setSearch(e.target.value)}></input>
            <h2>React App</h2>
        </div>
        <p>Cart Count: {cartCount}</p>
        </>
    );
}