import './style.css'

function ProductCard({title, price, image}) {
    return (
    
        <div className="card product-card" style={{width: "18rem"}}>
            <img src={image} className="card-img-top" alt="..." />
            <div className="card-body product-card-body">
                <h5 className="card-title product-card-title">{title}</h5>
                <p className="card-text product-card-text">Rs. {price}</p>
                <a href="#" className="btn btn-primary product-card-btn">Buy Now</a>
            </div>
        </div>
    )
}

export default ProductCard