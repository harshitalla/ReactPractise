import { useContext } from "react";
import Card from "./Card";
import ProductContext from "./Productcontext";

function Service(){
    var products=useContext(ProductContext);
    console.log(products)
    return (
        <>
        <h1>Hello</h1>
        <div className="container mt-4">
            <div className="row">
                <h2>for printing each product in for loop</h2>
                {products.map((p) => (
                    <div className="col-12 col-sm-6 col-md-4" key={p.productId}>
                        <Card product={p} />
                    </div>
                ))}
                <h2>for printing product more than 40000 price</h2>
                {products.filter((p) => p.productPrice>20000)
                .map((p)=>(
                    <div className="col-12 col-sm-6 col-md-4" key={p.productId}>
                        <Card product={p} />
                    </div>
                ))}
            </div>
        </div>
        </>
    );
}

export default Service;