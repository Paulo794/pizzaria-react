import React, { useState } from 'react';
import './Contato.css';

const Contato = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [errors, setErrors] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const validate = () => {
        let isValid = true;
        const newErrors = { name: '', email: '', message: '' };

        if (formData.name.trim() === '') {
            newErrors.name = 'O nome é obrigatório.';
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (formData.email.trim() === '') {
            newErrors.email = 'O e-mail é obrigatório.';
            isValid = false;
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Por favor, insira um e-mail válido.';
            isValid = false;
        }

        if (formData.message.trim() === '') {
            newErrors.message = 'A mensagem é obrigatória.';
            isValid = false;
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'A mensagem deve ter pelo menos 10 caracteres.';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            setFormData({ name: '', email: '', message: '' });
        }
    };

    return (
        <section id="contact" className="contact-section">
            <h2 className="title">Fale Conosco</h2>
            <form id="contact-form" className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="name">Nome:</label>
                    <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        placeholder="Seu nome completo"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    <span className="error-msg">{errors.name}</span>
                </div>

                <div className="form-group">
                    <label htmlFor="email">E-mail:</label>
                    <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        placeholder="seuemail@exemplo.com"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    <span className="error-msg">{errors.email}</span>
                </div>

                <div className="form-group">
                    <label htmlFor="message">Mensagem:</label>
                    <textarea 
                        id="message" 
                        name="message" 
                        rows="5" 
                        placeholder="Como podemos ajudar?"
                        value={formData.message}
                        onChange={handleChange}
                    ></textarea>
                    <span className="error-msg">{errors.message}</span>
                </div>

                <button type="submit" className="submit-btn">Enviar Mensagem</button>
            </form>
        </section>
    );
};

export default Contato;
