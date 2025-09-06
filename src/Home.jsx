//for external css code
// import './Home.css';
// function Home(){
//     return(
//         <>
//         <div className='container'>
//            <h1 className="myh1">HelloWorld</h1>
//         </div>
//         </>
//     );
// }
// export default Home

//for internal css code
function Home() {
  const Style1 = {
    color: "green",
    fontSize: "45px",
    textTransform: "uppercase",
  };

  return (
    <>
      <div className="container">
        <h1 className="myh1">HelloWorld</h1>
        <h1 style={Style1}>MEARN</h1>
      </div>
    </>
  );
}
export default Home