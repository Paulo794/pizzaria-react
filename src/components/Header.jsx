import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import logo from '../assets/logo.png';

const Header = () => {
    return (
        <header className="header">
            <div className="logo">
                <img src={logo} alt="Logo Pizzaria" />
            </div>
            <nav className="nav">
                <ul className="nav-list">
                    <li><Link to="/">Início</Link></li>
                    <li><a href="/#menu">Cardápio</a></li>
                    <li><Link to="/contato">Contato</Link></li>
                    <li>
                        <a href="#" className="hamburger">&#9776;</a>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;
