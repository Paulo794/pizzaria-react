import React from 'react';
import './CardapioPizza.css';
import pizza1 from '../assets/pizza1.jpg';
import pizza2 from '../assets/pizza2.jpg';
import pizza3 from '../assets/pizza3.jpg';

const pizzas = [
    {
        name: "Pizza de Calabresa",
        price: 45.00,
        desc: "Deliciosa pizza com molho de tomate, queijo mussarela, calabresa fatiada e cebola.",
        img: pizza1
    },
    {
        name: "Pizza de Pepperoni",
        price: 50.00,
        desc: "Clássica pizza de pepperoni com queijo derretido e borda crocante.",
        img: pizza2
    },
    {
        name: "Pizza Marguerita",
        price: 40.00,
        desc: "Saborosa pizza com tomate fresco, manjericão, queijo mussarela e azeite de oliva.",
        img: pizza3
    }
];

const CardapioPizza = ({ adicionarPizza }) => {
    return (
        <section className="pizza-container">
            {pizzas.map((pizza, index) => (
                <article key={index} className="pizza-card">
                    <img src={pizza.img} alt={pizza.name} className="pizza-img" />
                    <h3 className="pizza-title">{pizza.name}</h3>
                    <p className="pizza-desc">{pizza.desc}</p>
                    <p className="pizza-price">R$ {pizza.price.toFixed(2).replace('.', ',')}</p>
                    <button 
                        className="order-btn" 
                        onClick={() => adicionarPizza({ name: pizza.name, price: pizza.price })}
                    >
                        Comprar
                    </button>
                </article>
            ))}
        </section>
    );
};

export default CardapioPizza;
