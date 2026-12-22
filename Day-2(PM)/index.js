import React from "react"; //importing react library
import ReactDOM from "react-dom/client"; //importing react-dom library

const heading=React.createElement("h1",null,"Hello World"); //create a new h1 element in dynamic way
const root=ReactDOM.createRoot(document.getElementById('root'));//select the root element from the ReactDOM
root.render(heading); //add the newly created h1 element to the root element(DOM) using ReactDOM


// import React from "react";
// import ReactDOM from "react-dom/client";

// // Creating 5 headings
// const heading1 = React.createElement("h1", null, "Welcome to React");
// const heading2 = React.createElement("h2", null, "Introduction");
// const heading3 = React.createElement("h3", null, "What is React?");
// const heading4 = React.createElement("h4", null, "Why React?");
// const heading5 = React.createElement("h5", null, "Getting Started");




// // Creating 3 paragraphs
// const para1 = React.createElement(
//   "p",
//   null,
//   "React is a JavaScript library."
// );

// const para2 = React.createElement(
//   "p",
//   null,
//   "React helps us build user interfaces."
// );

// const para3 = React.createElement(
//   "p",
//   null,
//   "We can create reusable components using React."
// );

// // Creating a parent div and placing all elements inside it
// const container = React.createElement(
//   "div",
//   { className: "container" },
//   heading1,
//   heading2,
//   heading3,
//   para1,
//   heading4,
//   para2,
//   heading5,
//   para3
// );

// // Rendering into the root element
// const root = ReactDOM.createRoot(
//   document.getElementById("root")
// );

// root.render(container);