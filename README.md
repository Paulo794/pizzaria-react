# Pizzaria do Paulo - React Edition

Este projeto é uma Single Page Application (SPA) desenvolvida em **React** para a disciplina de Desenvolvimento Front-End. O objetivo foi migrar uma aplicação anteriormente feita em Vanilla JS para o ecossistema React, aplicando conceitos modernos de componentes, hooks e roteamento.

## Tecnologias Utilizadas

- **React 19**
- **React Router Dom** (Gerenciamento de rotas)
- **Hooks** (`useState`, `useEffect`)
- **CSS Modules** (Estilização modular por componente)
- **LocalStorage** (Persistência de dados do carrinho)

##  Arquitetura do Projeto

O projeto segue uma estrutura de pastas organizada para escalabilidade:

- `src/assets/`: Imagens e recursos estáticos.
- `src/components/`: Componentes reutilizáveis (Header, Footer, Cardapio, Carrinho, Modal, Contato).
- `src/hooks/`: Lógica de negócio extraída para hooks customizados (`useCarrinho`).
- `src/pages/`: Componentes de página que representam as rotas da aplicação.
- `src/App.jsx`: Configuração central de rotas e layout global.

## Funcionalidades

- **Navegação SPA**: Troca de páginas instantânea entre Início e Contato.
- **Carrinho de Compras**:
  - Adição e remoção de pizzas em tempo real.
  - Cálculo automático de totais.
  - Persistência: os itens do carrinho não somem ao atualizar a página (LocalStorage).
- **Modal de Resumo**: Confirmação de pedido com listagem de itens.
- **Formulário de Contato**: Validação robusta de campos (Nome, E-mail e Mensagem) utilizando estados do React.

## Como Executar o Projeto

1.  Certifique-se de ter o **Node.js** instalado.
2.  Entre na pasta do projeto:
    ```bash
    cd pizzaria-react
    ```
3.  Instale as dependências (caso necessário):
    ```bash
    npm install
    ```
4.  Inicie o servidor de desenvolvimento:
    ```bash
    npm start
    ```
5.  Acesse `http://localhost:3000` no seu navegador.

