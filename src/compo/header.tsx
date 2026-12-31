import "./header.css"
function Header(){
    return (
    <div>
        <header className="header">
        <div className="header__container">
            <a href="#home" className="header__logo-link">
            <img className="header__logo" src="/images/image_aa6abade.jpg" alt="Logo"/>
            </a>

        <nav className="header__nav" aria-label="Main navigation">
        <a href="#home" className="header__link header__link--active">Home</a>
        <a href="shop.html" className="header__link">Shop</a>
        <a href="cat.html" className="header__link">Categories</a>
        <a href="about.html" className="header__link">About</a>
        <a href="help.html" className="header__link">Help</a>
        </nav>

        <div className="header__actions">
        <div className="search-bar">
            <input className="search-bar__input" type="search" placeholder="Search Products..." aria-label="Search products" />
        </div>
        
        <a href="cart.html" className="header__icon-btn" aria-label="Cart">🛒</a>
        <a href="login.html" className="header__profile-btn">👤 me</a>
        
        <button className="header__toggle" aria-label="Toggle menu" aria-expanded="false">☰</button>
        </div>
    </div>

    <nav className="mobile-menu" aria-label="Mobile navigation">
        <a href="#home" className="mobile-menu__link">Home</a>
        <a href="shop.html" className="mobile-menu__link">Shop</a>
        <a href="cat.html" className="mobile-menu__link">Category</a>
        <a href="about.html" className="mobile-menu__link">About</a>
        <a href="help.html" className="mobile-menu__link">Help</a>
        <a href="cart.html" className="mobile-menu__link">🛒 Cart</a>
        <a href="login.html" className="mobile-menu__link">👤 Login</a>
    </nav>
    </header>
        </div>
        
    )
}
export default Header;