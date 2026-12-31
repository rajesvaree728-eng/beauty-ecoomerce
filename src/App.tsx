import Banner from "./compo/banner";
import Category from "./compo/category";
import Footer from "./compo/footer";
import Header from "./compo/header";
import Hero from "./compo/hero";
import Product from "./compo/product";
import "./App.css"
function App(){
  return(
    <div>
      <Header/>
      <Hero/>
      <Banner/>
      <Category/>
      <Product/>
      <Footer/>
    </div>
  )
}
export default App;