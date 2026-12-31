import "./footer.css"
function Footer(){
    return (
        <div>
            <footer className="footer">
  <div className="footer__container">
    
    <div className="footer__brand-col">
      <h2 className="footer__logo-text">Larya Fashion</h2>
      <p className="footer__description">
        Elevating your daily style wardrobe baselines with modern capsule fits and premium trend curations tailored meticulously for you.
      </p>
    </div>

    <div className="footer__nav-col">
      <h3 className="footer__heading">Shop</h3>
      <ul className="footer__list">
        <li><a href="men.html" className="footer__link">Men's Wear</a></li>
        <li><a href="women.html" className="footer__link">Women's Wear</a></li>
        <li><a href="foot.html" className="footer__link">Shoes & Footwear</a></li>
        <li><a href="acc.html" className="footer__link">Accessories</a></li>
      </ul>
    </div>

    <div className="footer__nav-col">
      <h3 className="footer__heading">Support</h3>
      <ul className="footer__list">
        <li><a href="help.html" className="footer__link">Help Center</a></li>
        <li><a href="#shipping" className="footer__link">Shipping & Delivery</a></li>
        <li><a href="#returns" className="footer__link">Returns & Exchanges</a></li>
        <li><a href="#track" className="footer__link">Track Order</a></li>
      </ul>
    </div>

    <div className="footer__nav-col">
      <h3 className="footer__heading">Company</h3>
      <ul className="footer__list">
        <li><a href="about.html" className="footer__link">About Us</a></li>
        <li><a href="#careers" className="footer__link">Careers</a></li>
        <li><a href="#contact" className="footer__link">Contact</a></li>
        <li><a href="#stores" className="footer__link">Store Locator</a></li>
      </ul>
    </div>

  </div>

  <div className="footer__baseline">
    <p className="footer__copyright">
      &copy; 2026 Larya Fashion. <span className="footer__all-rights">All rights reserved.</span>
    </p>
  </div>
</footer>

        </div>
    )
}
export default Footer;