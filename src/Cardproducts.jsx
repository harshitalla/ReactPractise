//for only one product
// import Card from "./Card";
// function Cardproducts() {
//     const obj = {
//         productName: "Asus",
//         productPrice: "30000",
//         imgurl: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQTLUv-tlZVyH98AHDs-q4w7ZcfaaOQc2H3kY4cW0cl7KL68_hRkSYPpQJ8KyzcEz7QgZojoaXVJP1zpk-N7b1-uFT62VD2HP60Aj0A3It02MGMERUTYOSP"
//     }
//     return (
//         <>
//             <h1>WELCOME</h1>
//             <div className="row">
//                 <div className="col-md-4">
//                     <Card product={obj} />
//                 </div>
//             </div>
//         </>
//     )
// }
// export default Cardproducts;


//the code which is i written
// import Card from "./Card";
// function Cardproducts() {
//     const products = [
//         {
//             productId: "1",
//             productName: "Asus",
//             productPrice: "30000",
//             imgurl: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQNucO-Y8uDgSHQJm9VBpbUaPXeZtTvD7k9hwAQV7XmhfK_CX_GFIMyDG-a6r49JCvJDPuNq0KWcQ2Bf_IGoBvW4hRJd6l542CbI-EYRlqCeM-UqnOqUq2Nsw"
//         },
//         {
//             productId: "2",
//             productName: "Lenovo",
//             productPrice: "50000",
//             imgurl: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.pexels.com%2Fsearch%2Flaptop%2F&psig=AOvVaw0FUWp_BUbXZCZrtxPcY_i3&ust=1757216548935000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCICZ0vybw48DFQAAAAAdAAAAABAK"
//         },
//         {
//             productId: "3",
//             productName: "HP",
//             productPrice: "60000",
//             imgurl: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRgvCV77qDTMvH28OSlz062u9c-RLTfyl8dXR7lLgNFThnB8Cau404LlVle7GMheLIU8-HOLPY4eVFcsk81jnHwwEYldOHeYdPwlkl41F1Cu5OAU9BSh9cLF1w"
//         }
//     ]
//     return (
//         <>
//             <div className="container mt-4">
//                 <div className="row">
//                     {
//                         products.map((p) => (
//                             <div className="col-md-3" key={p.productId}>
//                                 <Card product={p} />
//                             </div>
//                         ))
//                     }
//                 </div>
//             </div>
//         </>
//     )
// }
// export default Cardproducts;


// Cardproducts.jsx for multiple products
//the corrected code chatgpt has given 
import Card from "./Card";

function Cardproducts() {
    const products = [
        {
            productId: "1",
            productName: "Asus",
            productPrice: "30000",
            imgurl:
                "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQTLUv-tlZVyH98AHDs-q4w7ZcfaaOQc2H3kY4cW0cl7KL68_hRkSYPpQJ8KyzcEz7QgZojoaXVJP1zpk-N7b1-uFT62VD2HP60Aj0A3It02MGMERUTYOSP"
        },
        {
            productId: "2",
            productName: "Lenovo",
            productPrice: "50000",
            imgurl:
                "https://plus.unsplash.com/premium_photo-1711051475117-f3a4d3ff6778?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFwdG9wfGVufDB8fDB8fHww"
        },
        {
            productId: "3",
            productName: "HP",
            productPrice: "60000",
            imgurl:
                "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRgvCV77qDTMvH28OSlz062u9c-RLTfyl8dXR7lLgNFThnB8Cau404LlVle7GMheLIU8-HOLPY4eVFcsk81jnHwwEYldOHeYdPwlkl41F1Cu5OAU9BSh9cLF1w"
        }
    ];

    return (
        <div className="container mt-4">
            <div className="row">
                <h2>for printing each product in for loop</h2>
                {products.map((p) => (
                    <div className="col-12 col-sm-6 col-md-4" key={p.productId}>
                        <Card product={p} />
                    </div>
                ))}
                <h2>for printing product more than 40000 price</h2>
                {products.filter((p) => p.productPrice>40000)
                .map((p)=>(
                    <div className="col-12 col-sm-6 col-md-4" key={p.productId}>
                        <Card product={p} />
                    </div>
                ))}
            </div>
        </div>
    );
}
export default Cardproducts;


