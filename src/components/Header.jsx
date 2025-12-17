import logo from '../assets/logo.jpg'
export default function Header (){
    return(
        <header id="main-header">
            <div id="title">
            <h1 >REACTFOOD</h1>
            <img src={logo} alt="logo" />
            </div>
            <nav>
                <button className="text-button">Cart (0)</button>
            </nav>
        </header>
    );
}