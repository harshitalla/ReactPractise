import { Link, Outlet } from "react-router-dom";
function Navbar(){
    return(
        <>
        <nav className="navbar navbar-expand-md bg-dark navbar-dark">
            <ul className="navbar-nav">
                <li className="nav-item">
                    <Link className="nav-link text-white" to="/navapp/home">Home</Link></li>
                <li className="nav-item">
                    <Link className="nav-link" to="/navapp/about">About</Link></li>
                <li className="nav-item">
                    <Link className="nav-link" to="/navapp/service">Service</Link></li>
                <li className="nav-item">
                    <Link className="nav-link" to="/navapp/gallery">Gallery</Link></li>
                <li className="nav-item">
                    <Link className="nav-link" to="/navapp/contact">Contact</Link></li>
            </ul>
        </nav>
        <div className="container">
            <Outlet/>
        </div>
        </>
    )
}
export default Navbar;