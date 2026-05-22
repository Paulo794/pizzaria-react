import React from 'react';
import './Carrinho.css';

const Carrinho = ({ carrinho, removerPizza, openModal }) => {
    const total = carrinho.reduce((acc, item) => acc + item.price, 0);

    return (
        <section className="cart-container">
            <h2 className="cart-title">Carrinho de Compras</h2>
            <ul id="cart-items" className="cart-list">
                {carrinho.map((item) => (
                    <li key={item.id} className="cart-item">
                        <span>{item.name} - R$ {item.price.toFixed(2).replace('.', ',')}</span>
                        <button className="remove-btn" onClick={() => removerPizza(item.id)}>Remover</button>
                    </li>
                ))}
            </ul>
            <div className="cart-total">
                <strong>Total: R$ <span id="cart-total-value">{total.toFixed(2).replace('.', ',')}</span></strong>
            </div>
            <button id="checkout-btn" className="checkout-btn" onClick={openModal}>Finalizar Pedido</button>
        </section>
    );
};

export default Carrinho;
