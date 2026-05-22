import { useState, useEffect } from 'react';

const STORAGE_KEY = 'carrinhoFatec';

const useCarrinho = () => {
    const [carrinho, setCarrinho] = useState([]);

    // Carregar dados do localStorage ao montar
    useEffect(() => {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            setCarrinho(JSON.parse(savedData));
        }
    }, []);

    // Salvar automaticamente no localStorage quando o carrinho mudar
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(carrinho));
    }, [carrinho]);

    const adicionarPizza = (novaPizza) => {
        const item = {
            ...novaPizza,
            id: Date.now() + Math.random()
        };
        setCarrinho([...carrinho, item]);
    };

    const removerPizza = (id) => {
        setCarrinho(carrinho.filter(item => item.id !== id));
    };

    const limparCarrinho = () => {
        setCarrinho([]);
        localStorage.removeItem(STORAGE_KEY);
    };

    return {
        carrinho,
        adicionarPizza,
        removerPizza,
        limparCarrinho
    };
};

export default useCarrinho;
