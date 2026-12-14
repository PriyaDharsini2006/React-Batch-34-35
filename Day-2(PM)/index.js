import React from "react"; //importing react library
import ReactDOM from "react-dom/client"; //importing react-dom library

const heading=React.createElement("h1",null,"Hello World"); //create a new h1 element in dynamic way
const root=ReactDOM.createRoot(document.getElementById('root'));//select the root element from the ReactDOM
root.render(heading); //add the newly created h1 element to the root element(DOM) using ReactDOM