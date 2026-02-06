import './App.css'
import Header from './components/Header'
import ProductCardList from "./components/ProductList";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <Header title="Products Showcase"/>
      <ProductCardList />
      <Footer title="Products Showcase"/>
    </>
  )
}

export default App
