import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css" ;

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
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App(){
  return (
    <div className="container">
      <Header/>
      <Menu/>
      <Footer/>
    
    </div>
  )
}

function Header(){
return(
  <div className="header">
    <h1> Welcome to JOY Pizzaria!</h1>
  </div>
)
}
function Menu(){
return(
  <main className="menu">
    <h2>Our Menu</h2>
    <p>Authentic Italian cuisine. Creative dishes to choose from. All from our stove oven, all organic and delicious.</p>
    <ul className="pizzas">
      {pizzaData.map((pizza) =>
      (
        <Pizza pizzaObj ={pizza} key={pizza.name}/>
      ))}
    </ul>

   {/* <Pizza name='Pizza Spinaci'
    photoName ='pizzas/spinaci.jpg' 
    ingredients = "Tomato, mozarella, spinach, and ricotta cheese"
    price = {12}
    />
    <Pizza
    name="Pizza Prosciutto"
    photoName = "pizzas/prosciutto.jpg"
    ingredients = "Tomato, mozarella, ham, aragula, and burrata cheese"
    price= {10}
    />*/}
  </main>
)
}

function Pizza({pizzaObj}){

  // if(pizzaObj.soldOut) return null;
  return(
    <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : "" }`}>
      <div>
        <img src= {pizzaObj.photoName} alt={pizzaObj.name}></img>
      <h2>{pizzaObj.name}</h2>
      <p>{pizzaObj.ingredients}</p>
      <span>{pizzaObj.soldOut ? "SOLD OUT!" : pizzaObj.price}</span>
      </div>
    </li>
  )
}
function Footer(){ 
  const hour = new Date().getHours();
  const openHour = 10;
  const closeHour = 20;
  const isopen = hour >= openHour && hour <= closeHour;
  console.log(isopen);
return(
  <footer className="footer">
    {isopen ? (
<div className ="order">
  <p> come visit us or order online! We're open from {openHour}:00 to until {closeHour}:00 .</p>
  <button className="btn">Order</button>
</div> 
) : ( <p>We will be open at {openHour}:00 . </p>
)}
  </footer>
)}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App/>);

