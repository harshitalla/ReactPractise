//for using functional component
// function Functional(){
//     return(
//         <div>
//             <h1>MEARN stack development</h1>
//         </div>
//     )
// }
// export default Functional;

//for using property
function Functional(props){
    return(
        <div>
            <h1>MEARN stack development by {props.username} and age is {props.age} years old</h1>
        </div>
    )
}
export default Functional;