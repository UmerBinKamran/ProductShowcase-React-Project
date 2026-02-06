import './style.css'
import "bootstrap/dist/css/bootstrap.min.css";
import ProductCard from "./ProductCard.jsx";
import ProductImage1 from '../assets/Product1.png'
import ProductImage2 from '../assets/Product2.jpg'
import ProductImage3 from '../assets/Product3.jfif'
import ProductImage4 from '../assets/Product4.jfif'
import ProductImage5 from '../assets/Product5.jfif'
import ProductImage6 from '../assets/Product6.jfif'
import ProductImage7 from '../assets/Product7.jfif'
import ProductImage8 from '../assets/Product8.jfif'
import ProductImage9 from '../assets/Product9.jfif'
import ProductImage10 from '../assets/Product10.jfif'
import ProductImage11 from '../assets/Product11.jfif'
import ProductImage12 from '../assets/Product12.jpg'

function ProductCardList() {
  const products = [
    { id: 1, title:"Men's Shirt", price:"2000", image:ProductImage1 },
    { id: 2, title:"Men's T-Shirt", price:"1500", image:ProductImage2 },
    { id: 3, title: "Unisex T-Shirt", price: 1500, image: ProductImage3 },
    { id: 4, title: "Yellow T-Shirt", price: 1800, image: ProductImage4 },
    { id: 5, title:"Men's Shirt", price:"2500", image:ProductImage5 },
    { id: 6, title:"Stylish Black T-Shirt", price:"1800", image:ProductImage6 },
    { id: 7, title:"Unisex Hoodie", price:"3000", image:ProductImage7 },
    { id: 8, title:"Unisex Hoodie", price:"2800", image:ProductImage8 },
    { id: 9, title:"Men's Hoodie", price:"2800", image:ProductImage9 },
    { id: 10, title:"Denim Jacket", price:"3500", image:ProductImage10 },
    { id: 11, title:"Puffer Jacket", price:"4000", image:ProductImage11 },
    { id: 12, title:"Leather Jacket", price:"5000", image:ProductImage12 }
  ];

  return (
    <div className="container mt-4">
      <div className="row">
        {products.map((product) => (
          <div
            key={product.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center"
          >
            <ProductCard
              title={product.title}
              price={product.price}
              image={product.image}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCardList;
