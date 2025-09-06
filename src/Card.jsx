// function Card(props) {
//     return (
//         <>
//             <div className="card" style={{ height: "150px" }}>
//                 <div className="card-header">
//                     <img src={props.product.imgurl} className="card-img-top" alt="" />
//                 </div>
//                 <div className="card-body">
//                     <h1 className="card-title">{props.product.productName}</h1>
//                     <h2>price:{props.product.productPrice}</h2>
//                 </div>
//                 <div className="card-footer">
//                     <button className="btn btn-success">BuyNow</button>
//                 </div>

//             </div>
//         </>
//     )
// }
// export default Card;


function Card(props) {
    return (
        <>
            <div className="card shadow-sm" style={{ width: "18rem", margin: "10px auto" }}>
                <img
                    src={props.product.imgurl}
                    className="card-img-top"
                    alt={props.product.productName}
                    style={{ height: "200px", objectFit: "cover" }}
                />

                <div className="card-body text-center">
                    <h5 className="card-title">{props.product.productName}</h5>
                    <p className="card-text">Price: ₹{props.product.productPrice}</p>
                    <button className="btn btn-success">Buy Now</button>
                </div>
            </div>
        </>
    );
}

export default Card;
