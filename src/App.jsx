import { Children, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Helloworld from './Helloworld'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Navbar from './Navbar'
import Home from './Home'
import About from './About'
import Service from './Service'
import Gallery from './Gallery'
import Contact from './Contact'


import Reusablevalues from './Reusablevalues'
import Cardproducts from './Cardproducts'
import { ProductProvider } from './Productcontext'


function App() {
  const [count, setCount] = useState(0)

  return (
    //for importing helloworld functions
    // <>
    //  <Helloworld/>
    // </>


    // for navbar paths without validations and Childrenrouting
    // <>
    // <BrowserRouter>
    //   <Navbar />
    //   <Routes>
    //     <Route path="/" element={<Home/>}></Route>
    //     <Route path="/about" element={<About/>} ></Route>
    //     <Route path="/service" element={<Service/>} ></Route>
    //     <Route path="/gallery" element={<Gallery/>} ></Route>
    //     <Route path="/contact" element={<Contact/>} ></Route>
    //   </Routes>
    // </BrowserRouter>
    //  </>

    //for children Routing and after login sucess
    // <>
    //   <BrowserRouter>
    //     <Routes>
    //       <Route path="/" element={<Login />}></Route>
    //       <Route path="/navapp" element={<Navbar />}>
    //         <Route path="home" element={<Home />}></Route>
    //         <Route path="about" element={<About />} ></Route>
    //         <Route path="service" element={<Service />} ></Route>
    //         <Route path="gallery" element={<Gallery />} ></Route>
    //         <Route path="contact" element={<Contact />} ></Route>
    //       </Route>
    //     </Routes>
    //   </BrowserRouter>
    // </>


   //By using ProductContext and ProductProvider
    <BrowserRouter>
      <ProductProvider>
        <Routes>
          <Route path="/" element={<Login />}></Route>
          <Route path="/navapp" element={<Navbar />}>
            <Route path="home" element={<Home />}></Route>
            <Route path="about" element={<About />} ></Route>
            <Route path="service" element={<Service />} ></Route>
            <Route path="gallery" element={<Gallery />} ></Route>
            <Route path="contact" element={<Contact />} ></Route>
          </Route>
        </Routes>
      </ProductProvider>

    </BrowserRouter>


    //for Reusable component
    // <>
    // <Reusablevalues/>
    // </>

    //for products displaying
    // <>
    // <Cardproducts/>
    // </>

  )
}

export default App
