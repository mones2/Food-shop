import logo from '../assets/logo.jpg'
export default function Header (){
    return(
        <header id="main-header">
            <div id="title">
            <h1 >REACTFOOD</h1>
            <img src={logo} alt="logo" />
            </div>
            <nav>
                <button className="cart-total">Cart (0)</button>
            </nav>
        </header>
    );
}