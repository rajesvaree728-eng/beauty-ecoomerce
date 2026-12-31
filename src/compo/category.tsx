import "./category.css"
function Category(){
    return (
        <div>
            <section className="categories" aria-labelledby="categories-heading">
  <h2 className="categories__title" id="categories-heading">Featured Categories</h2>
  
  <div className="categories__grid">
    
    <article className="category-card">
      <a href="men.html" className="category-card__link">
        <div className="category-card__image-wrapper">
          <img className="category-card__image" src="/images/makeup.jpeg" alt="Men's contemporary minimal streetwear collection" loading="lazy"/>
        </div>
        <div className="category-card__meta">
          <p className="category-card__name">Makeup Kit's</p>
        </div>
      </a>
    </article>

    <article className="category-card">
      <a href="women.html" className="category-card__link">
        <div className="category-card__image-wrapper">
          <img className="category-card__image" src="/images/skincare.jpeg" alt="Women's modern curation and editorial capsule looks" loading="lazy"/>
        </div>
        <div className="category-card__meta">
          <p className="category-card__name">Skincare</p>
        </div>
      </a>
    </article>

    <article className="category-card">
      <a href="foot.html" className="category-card__link">
        <div className="category-card__image-wrapper">
          <img className="category-card__image" src="/images/nail♡.jpeg" alt="Curated trending sneakers and classic silhouettes" loading="lazy"/>
        </div>
        <div className="category-card__meta">
          <p className="category-card__name">Nails</p>
        </div>
      </a>
    </article>

    <article className="category-card">
      <a href="acc.html" className="category-card__link">
        <div className="category-card__image-wrapper">
          <img className="category-card__image" src="/images/brushes.jpeg" alt="Minimalist accessories, jewelry, and modern lifestyle pieces" loading="lazy"/>
        </div>
        <div className="category-card__meta">
          <p className="category-card__name">Tools & Brushes</p>
        </div>
      </a>
    </article>

    <article className="category-card">
      <a href="ethnic.html" className="category-card__link">
        <div className="category-card__image-wrapper">
          <img className="category-card__image" src="/images/hygine.jpeg" alt="Intricately detailed contemporary traditional clothing lines" loading="lazy"/>
        </div>
        <div className="category-card__meta">
          <p className="category-card__name">Hygine</p>
        </div>
      </a>
    </article>
  </div>
</section>

        </div>
    )
}
export default Category;