import "./hero.css"
function Hero(){

    return (
        <div>
            
  <main className="fashion-main" id="home">
    <section className="fashion-title">
      <div className="title-content">
        <p className="hero-eyebrow">CURATED WITH ART</p>
        <h1 className="blooms-gold-title">Blooms Makeup</h1>
        <span className="hero-subtitle">Make starts with you.</span>
      </div>
    </section>

    <section className="hero-container">
      <div className="makeup-area">
          <img src="/images/hero.jpg"alt="main bg image"></img>

        <div className="model-wrapper">
          <div className="hotspot foundation-hotspot"  data-product="foundation">
              <div className="card">
            <img src="/images/foundation.jpg"></img>
                <div className="card-info">
                <p>Fitme foundation</p>
                <span className="price">$450</span>
                </div>
              </div>
          </div>
          <div className="hotspot blush-hotspot" data-product="blush">
          <div className="blush-image">
              <div className="card">
            <img src="/images/blush.jpg"></img>
                <div className="card-info">
              <p>Blush Leekme</p>
              <span className="price">$65</span>
            </div>
            </div>
          </div>
          </div>
          <div className="hotspot brush-hotspot" data-product="brush">
          <div className="brush-image">
              <div className="card">
            <img src="/images/brush.jpg"></img>
              <div className="card-info">
              <p>Fit Brushes </p>
              <span className="price">$35</span>
            </div>
            </div>
          </div>
          </div>
          <div className="hotspot highlighter-hotspot" data-product="highlighter">
          <div className="highlighter-image">
             <div className="card">
            <img src="/images/highlighter.jpg"></img>
              <div className="card-info">
              <p>Highlighter plleate </p>
              <span className="price">$78</span>
            </div>
            </div>
          </div>
          </div>
          <div className="hotspot lip-hotspot" data-product="lip">
          <div className="lip-image">
             <div className="card">
            <img src="/images/lip.jpg"></img>
              <div className="card-info">
              <p>Lip Stick </p>
              <span className="price">$550</span>
            </div>
            </div>
            </div>
          </div>
          <div className="hotspot lipgloss-hotspot" data-product="lipgloss">
          <div className="lipgloss-image">
             <div className="card">
            <img src="/images/lipgloss.jpg"></img>
            <div className="card-info">
              <p>Lip Gloss </p>
              <span className="price">$25</span>
            </div>
            </div>
            </div>
          </div>
          <div className="hotspot platee-hotspot" data-product="platee">
          <div className="platee-image">
             <div className="card">
            <img src="/images/platee.jpg"></img>
              <div className="card-info">
              <p>Eye Colors </p>
              <span className="price">$450</span>
              </div>
            </div>
            </div>
          </div>
          <div className="hotspot lipstick-hotspot" data-product="lipstick">
          <div className="lipstick-image">
             <div className="card">
            <img src="/images/lipstick.jpg"></img>
            <div className="card-info">
              <p>Lip Stick </p>
              <span className="price">$789</span>
            </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
        </div>
    )
}
export default Hero;