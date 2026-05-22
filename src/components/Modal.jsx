import React from 'react';
import './Modal.css';

const Modal = ({ carrinho, closeModal, confirmOrder }) => {
    const totalValue = carrinho.reduce((acc, item) => acc + item.price, 0);

    return (
        <div id="order-modal" className="modal-overlay" onClick={closeModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2 className="modal-title">Resumo do Pedido</h2>
                <div id="modal-items-list" className="modal-items">
                    {carrinho.map((item, index) => (
                        <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                            <span>{item.name}</span>
                            <span>R$ {item.price.toFixed(2).replace('.', ',')}</span>
                        </div>
                    ))}
                </div>
                <div className="modal-summary">
                    <p>Total de itens: <span id="modal-total-qty">{carrinho.length}</span></p>
                    <p><strong>Total: R$ <span id="modal-total-value">{totalValue.toFixed(2).replace('.', ',')}</span></strong></p>
                </div>
                <div className="modal-actions">
                    <button id="close-modal" className="modal-btn secondary" onClick={closeModal}>Fechar Modal</button>
                    <button id="confirm-order" className="modal-btn primary" onClick={confirmOrder}>Confirmar</button>
                </div>
            </div>
        </div>
    );
};

export default Modal;
