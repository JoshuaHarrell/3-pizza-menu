import React from "react";
import ReactDOM from "react-dom/client";

function App() {
  return (
    <div> 
      <h1>Hello React</h1>
      <Pizza /> 
    </div>
  );
}

const pizzaData = [
{
  name: "Focaccia",
  ingredients: "Bread with italian olive oil and rosemary",
  price: 6,
  photoName: "pizzas/focaccia.jpg",
  soldOut: false,  
},
{
  name: "Pizza Margherita",
  ingredients: "Tomato and mozarella",
  price: 10,
  photoName: "pizzas/margherita.jpg",
  soldOut: false,  
},
{
  name: "Pizza Spinaci",
  ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
  price: 12,
  photoName: "pizza/spinaci.jpg",
  soldOut: false,  
},
{
  name: "Pizza Funghi",
  ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
  price: 12,
  photoName: "pizza/funghi.jpg",
  soldOut: false,  
},
{
  name: "Pizza Salanino",
  ingredients: "Tomato, mozarella, pepperoni",
  price: 15,
  photoName: "pizza/salanino.jpg",
  soldOut: true,   
},
{
  name: "Pizza Prosciutto",
  ingredients: "Tomato, mozarella, and pepperoni",
  price: 16,
  photoName: "pizza/prosciutto.jpg",
  soldOut: false
 },
];

function App() {
    return (
      <div>
        <h1>Hello React</h1>
        <Pizza />
        <Pizza />
        <Pizza />
      </div>   
    );
}

function Pizza() {
  return (
  <div>
  <img src="pizzas/spinaci.jpg" alt="Pizza spinaci" />  
  <h2>Pizza Spinaci</h2>
  <p>Tomato, mozarella, spinach, and ricotta cheese</p>;
  </div>
  );
}

// React v18
const root = ReactDOM.createRoot(document.getElementById
("root"));
root.render(
  <React.StrictMode>
    <App />
    <Pizza />
  </React.StrictMode>
);

// React before 18
// React.render(<App />, document.getElementById("root"));