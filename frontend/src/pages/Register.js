import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api/api';
import '../styles/Form.css';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const res = await registerUser({ name, email, password });
      alert('Cadastro realizado com sucesso!');
      navigate('/login');
    } catch (err) {
      console.error(err);
      alert('Erro ao realizar cadastro.');
    }
  };

  return (
    <div className="form-container">
      <h2>Cadastro</h2>
      <input placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Senha" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      
      <div className="form-buttons">
        <button className="back-button" onClick={() => navigate('/')}>Voltar</button>
        <div className='entrar'>
        <p>Já tem cadastro?</p> <button className="link-button" onClick={() => navigate('/Login')}>Entrar</button>
        </div>
        <button className="submit-button" onClick={handleRegister}>Cadastrar</button>
      </div>
    </div>
  );
}
