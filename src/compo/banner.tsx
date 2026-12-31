import { useCallback, useEffect, useState } from "react";
import type { SlideItem } from "../data/slidetypes";
import "./banner.css";
  const SLIDES :SlideItem[]=[
    {
      id:1,
        title: "Velvet Matte Collection",
    description: "Weightless pigment crafted for all-day comfort and a soft-focus editorial finish.",
    image: "/images/1.jpg",
    primaryText: "Shop Collection",
    secondaryText: "Explore Shades",
    },{
       id: 2,
    title: "Radiant Dew Foundation",
    description: "Breathable, buildable coverage infused with botanical oils for a natural lit-from-within glow.",
    image: "/images/2.jpeg",
    primaryText: "Shop Now",
    secondaryText: "Find Your Match",
    },{
          id: 3,
    title: "Artisan Eye Palettes",
    description: "Twelve richly pressed satin and shimmer tones designed to blend effortlessly.",
    image: "/images/3.jpeg",
    primaryText: "View Palettes",
    secondaryText: "Watch Tutorial",
    },{
      id: 4,
    title: "Silk Satin Lip Oils",
    description: "Mirror-like shine meets deep hydration without any stickiness.",
    image: "/images/4.jpeg",
    primaryText: "Shop Lips",
    secondaryText: "View All",
    },
  ];
  function HeroSlider(){
    const [currentSlide,setCurrentSlide]=useState<number>(0);
    const [ispaused,setIspaused]=useState<boolean>(false);
    const totalSlide = SLIDES.length;
    const nextSlide = useCallback(()=>{
      setCurrentSlide((prev)=> (prev +1)% totalSlide);
    },[totalSlide]);
   
    useEffect(()=>{
      if (ispaused || totalSlide <= 1) return;
        const timer = window.setInterval(nextSlide,1000);
        return () => window.clearInterval(timer);
    },[ispaused,nextSlide,totalSlide]);

    return (
      <section className="hero" 
              onMouseEnter={()=>setIspaused(true)}
              onMouseLeave={()=>setIspaused(false)}
            aria-label="Featured Collections">
      <div className="hero__slider"style={{ transform: `translateX(-${currentSlide * 25}%)` }}>
    {SLIDES.map((slide)=> (
      <div key={slide.id} className="hero__slide">
        <img src={slide.image} alt={slide.title} className="hero__image" />
    
      <div className="hero__content">
        <h2 className="hero__title">{slide.title}</h2>
        <p className="hero__description">{slide.description}</p>
        <div className="hero__actions">
          <button className="btn btn--primary">{slide.primaryText}</button>
          <button className="btn btn--secondary">{slide.secondaryText}</button>
        </div>
      </div>
    </div>
    ))}
    </div>
 
<div className="hero__dots">
  {SLIDES.map ((slide,index)=> (
    <button key={slide.id} type="button" onClick={()=> setCurrentSlide(index)} className={index === currentSlide ? "hero__dot hero__dot--active" : "hero__dot"}/>
  ))}
</div>
</section>
)
  }
export default HeroSlider;