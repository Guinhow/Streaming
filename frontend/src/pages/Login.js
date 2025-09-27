import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../api/api';
import '../styles/Form.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginUser({ email, password });
      console.log(res);
      if (res.id) {
        localStorage.setItem('token', res.id); 
        alert('Login realizado com sucesso!');
        navigate('/dashboard');
      } else {
        alert('Email ou senha incorretos');
      }
    } catch (err) {
      console.error(err);
      alert('Erro ao fazer login.');
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Senha" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      
      <div className="form-buttons">
        <button className="back-button" onClick={() => navigate('/')}>Voltar</button>
        <div className='entrar'>
        <p>Não tem cadastro?</p> <button className="link-button" onClick={() => navigate('/Register')}>Cadastrar</button>
        </div>
        <button className="submit-button" onClick={handleLogin}>Entrar</button>
      </div>
    </div>
  );
}
