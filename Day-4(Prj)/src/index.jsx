import React from "react"; //importing react library
import ReactDom from "react-dom/client"; //importing react-dom library
import "./index.css" //importing css file
import Header from "./components/Header";
import {Products } from "./components/Products";
import Footer from "./components/Footer";
import Hero from "./components/Hero";

// const heading=<h1>Hello</h1> //JSX syntax to create a new h1 element in dynamic way



// const heading=<h1>Hello World</h1>



const Applelayout=()=>{
    return (
        <div>
            <Header/>
            <Hero/>
            <Products/>
            <Footer/>
        </div>
    )
}



// const F1=()=>{
//    // return  <div><div/>
//     return <>
//     {/* <h1 className="header">Footer</h1>  */}
//     <h1 className="text-3xl font-bold underline">Footer</h1>
//     <button>Click Me</button>
//     </>
// }


// const heading=React.createElement("h1",null,"Hello World"); //create a new h1 element in dynamic way

const root=ReactDom.createRoot(document.getElementById('root'));
root.render(<Applelayout />); //add the newly created h1 element to the root element(DOM) using ReactDOM
