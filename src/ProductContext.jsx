import { createContext, useState } from "react";
var Productcontext = createContext();
export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([
        {
            productId: 1,
            productName: "Asus tuf gaming",
            productPrice: "30000",
            imgurl: "https://dlcdnwebimgs.asus.com/gain/8b25250f-bf55-425f-93bd-b5d8e2744b3e/"
        },
        {
            productId: 2,
            productName: "Acer predator",
            productPrice: "95000",
            imgurl: "https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/305888_0_ppkjvd.png"
        },
        {
            productId: 3,
            productName: "HP OMEN",
            productPrice: "98000",
            imgurl: "https://images-cdn.ubuy.co.in/6619a1d6d972576359145534-hp-omen-gaming-15-6-fhd-i7-7700hq.jpg"
        }
    ])
    return(
        <Productcontext.Provider value={products}>{children}</Productcontext.Provider>
    )
}
export default Productcontext;