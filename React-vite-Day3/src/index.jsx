import React from "react"; //importing react library
import ReactDOM from "react-dom/client"; //importing react-dom library

const heading=React.createElement("h1",null,"Hello Worlds"); //create a new h1 element in dynamic way (HMR )


//JSX ==> React.createElement() ===> JS object ==> HTML DOM
//babel compiler will convert JSX into React.createElement() and then 
// React will convert it into JS object and 
// finally it will be converted into HTML DOM


//1
const para=<h1>Hello</h1>


//2
// const f1=()=>{
//     return <h1>Hello</h1>
// }

// const f2=()=>{
//     return "Header"
// }


// const f3=()=>{
//     return <h1>Hello</h1>
// }


const F4=()=>{
    return (
        <div>
        <h1>Hello</h1>
        <h2>World</h2>
        <h2>React</h2>
       </div>
    )
}


// console.log(para); //print the newly created h1 element in the console
const root=ReactDOM.createRoot(document.getElementById('root'));//select the root element from the ReactDOM
// root.render(heading); //add the newly created h1 element to the root element(DOM) using ReactDOM
// root.render(para); //add the newly created h1 element to the root element(DOM) using ReactDOM

root.render(<F4 />)




/*
JSX=== HTML + JS
In React, JSX (JavaScript XML) is a syntax extension that allows you to write HTML-like code within your JavaScript code. It provides a more intuitive way to define the structure and appearance of your user interface components.
*/