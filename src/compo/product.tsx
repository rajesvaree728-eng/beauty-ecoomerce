import "./product.css"
function Product(){
    return (
        <div>
            <section className="products" aria-labelledby="products-heading">
            <h2 className="products__title" id="products-heading">Featured Products</h2>

            <div className="products__grid">
              
              <div className="product-card">
                <div className="product-card__image-wrapper">
                  <img className="product-card__image" src="/images/Maybelline sky high mascara, my absolute favorite 🩷🛍️.jpeg" alt="BULLMER Men's Trendy Shirt and Pants Set" loading="lazy"/>
                  <button className="product-card__wishlist-btn" aria-label="Add to wishlist" aria-pressed="false">💜</button>
                </div>
                <div className="product-card__info">
                  <h3 className="product-card__name">Maybelline sky high mascara, my absolute favorite 🩷🛍️</h3>
                  <div className="product-card__rating">
                    <span className="product-card__stars">4.6 ★</span>
                    <span className="product-card__reviews-count">(1k reviews)</span>
                  </div>
                  <p className="product-card__price">₹886</p>
                </div>
              </div>

                <div className="product-card">
                  <div className="product-card__image-wrapper">
                    <img className="product-card__image" src="/images/clean skin nights that feel effortless.jpeg" alt="KD Georgette Women's Floral Printed Anarkali Kurta Pant Set" loading="lazy"/>
                    <button className="product-card__wishlist-btn" aria-label="Add to wishlist" aria-pressed="false">💜</button>
                  </div>
                  <div className="product-card__info">
                  <div className="product-card__name"> clean skin nights that feel effortless</div>
                    <div className="product-card__rating">
                      <span className="product-card__stars">4.6 ★</span>
                      <span className="product-card__reviews-count">(1k reviews)</span>
                    </div>
                    <p className="product-card__price">₹949</p>
                  </div>
                </div>

                  
                <div className="product-card">
                  <div className="product-card__image-wrapper">
                    <img className="product-card__image" src="/images/The Biggest Beauty Product Trend of 2019 Is Almost Good Enough to Eat.jpeg" alt="KD Georgette Women's Floral Printed Anarkali Kurta Pant Set" loading="lazy"/>
                    <button className="product-card__wishlist-btn" aria-label="Add to wishlist" aria-pressed="false">💜</button>
                  </div>
                    <div className="product-card__info">
                  <div className="product-card__name">The Biggest Beauty Product Trend of 2019 Is Almost Good Enough to Eat</div>
                    <div className="product-card__rating">
                      <span className="product-card__stars">4.6 ★</span>
                      <span className="product-card__reviews-count">(1k reviews)</span>
                    </div>
                    <p className="product-card__price">₹949</p>
                  </div>
                </div>
                
                  <div className="product-card">
                    <div className="product-card__image-wrapper">
                      <img className="product-card__image" src="/images/Discover Amazon's Top Hair Care Deals for 2026.jpeg" alt="Zibuyu 2 Piece Couple Bracelets Set" loading="lazy"/>
                      <button className="product-card__wishlist-btn" aria-label="Add to wishlist" aria-pressed="false">💜</button>
                    </div>
                    <div className="product-card__info">
                      <h3 className="product-card__name">Discover Amazon's Top Hair Care Deals for 2026</h3>
                      <div className="product-card__rating">
                        <span className="product-card__stars">4.6 ★</span>
                        <span className="product-card__reviews-count">(1k reviews)</span>
                      </div>
                      <p className="product-card__price">₹292</p>
                    </div>
                  </div>

                  <div className="product-card">
                    <div className="product-card__image-wrapper">
                      <img className="product-card__image" src="/images/download.jpeg" alt="Peacock Embroidered Couple Matching Outfit" loading="lazy"/>
                      <button className="product-card__wishlist-btn" aria-label="Add to wishlist" aria-pressed="false">💜</button>
                    </div>
                    <div className="product-card__info">
                      <h3 className="product-card__name">Peacock skincare shiefh</h3>
                      <div className="product-card__rating">
                        <span className="product-card__stars">4.6 ★</span>
                        <span className="product-card__reviews-count">(1k reviews)</span>
                      </div>
                      <p className="product-card__price">₹6,249</p>
                    </div>
                  </div>

            <div className="product-card">
              <div className="product-card__image-wrapper">
                <img className="product-card__image" src="/images/vaseline lipbalms are the cutest!.jpeg" alt="Twinning Couple Matching Outfit" loading="lazy"/>
                <button className="product-card__wishlist-btn" aria-label="Add to wishlist" aria-pressed="false">💜</button>
              </div>
              <div className="product-card__info">
                <h3 className="product-card__name">vaseline lipbalms are the cutest</h3>
                <div className="product-card__rating">
                  <span className="product-card__stars">4.6 ★</span>
                  <span className="product-card__reviews-count">(1k reviews)</span>
                </div>
                <p className="product-card__price">₹2,198</p>
                </div>
              </div>
            </div>
        </section>
        </div>
    )
}
export default Product