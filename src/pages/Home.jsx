import React, { useState } from 'react';
import CardapioPizza from '../components/CardapioPizza';
import Carrinho from '../components/Carrinho';
import Modal from '../components/Modal';
import useCarrinho from '../hooks/useCarrinho';

const Home = () => {
    const { carrinho, adicionarPizza, removerPizza, limparCarrinho } = useCarrinho();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => {
        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }
        setIsModalOpen(true);
    };

    const closeModal = () => setIsModalOpen(false);

    const confirmOrder = () => {
        alert("Pedido finalizado com sucesso!");
        limparCarrinho();
        closeModal();
    };

    return (
        <main className="main-content">
            <h1 id="menu" className="title" style={{ textAlign: 'center', marginBottom: '40px', fontSize: '36px', color: '#d32f2f' }}>Menu</h1>
            
            <CardapioPizza adicionarPizza={adicionarPizza} />
            
            <Carrinho 
                carrinho={carrinho} 
                removerPizza={removerPizza} 
                openModal={openModal} 
            />

            {isModalOpen && (
                <Modal 
                    carrinho={carrinho} 
                    closeModal={closeModal} 
                    confirmOrder={confirmOrder} 
                />
            )}
        </main>
    );
};

export default Home;
