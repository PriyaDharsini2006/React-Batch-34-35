//import React from "react"; //importing react library
// import ReactDOM from "react-dom/client"; //importing react-dom library


//JSX====HTML+JS
//In react, (Js XML) that allows you to write HTML-like code within your JavaScript code. 

          
//JSX ===> React.createElement() ====> JS object  ====> HTML DOM
//babel compiler converts JSX into React.createElement() 
//React will convert Js object into HTML DOM 


// const heading=<h1>Hello</h1> //JSX syntax to create a new h1 element in dynamic way



// const  f1=()=>{
//     return "Header"
// }



// const f2=()=>{
//     return <h1>Hello</h1>
// }


// const F3=()=>{
//     return <h1>Hello</h1>
// }


// const F4=()=>{
//     return (
//         <>
//             <h1>Hello</h1>
//             <h2>Welcome</h2>
//             <h3>React</h3>
//         </>
//     )
// }


// console.log(heading); //JSX is converted into JS object by babel compiler

// // const heading=React.createElement("h1",null,"Hello World"); //create a new h1 element in dynamic way
// const root=ReactDOM.createRoot(document.getElementById('root'));//select the root element from the ReactDOM
// // root.render(F4()); //add the newly created h1 element to the root element(DOM) using ReactDOM
// //root.render(<F4/>); //add the newly created h1 element to the root element(DOM) using ReactDOM

// root.render(<F4></F4>)