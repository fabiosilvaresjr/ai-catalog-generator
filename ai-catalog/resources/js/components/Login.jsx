import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        const toastId = toast.loading('Autenticando...');

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.mensagem || 'Erro ao fazer login.');
            }

            // O SEGREDO ESTÁ AQUI: Salvamos o Token no navegador!
            localStorage.setItem('auth_token', data.access_token);
            
            toast.success('Login realizado com sucesso!', { id: toastId });
            
            // Avisa o App.jsx que deu tudo certo para ele mudar de tela
            onLoginSuccess(); 

        } catch (error) {
            toast.error(error.message, { id: toastId });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', fontFamily: 'sans-serif' }}>
            <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
                <h2 style={{ textAlign: 'center', color: '#2d3748', marginBottom: '10px' }}>Acesso Restrito</h2>
                <p style={{ textAlign: 'center', color: '#718096', marginBottom: '30px', fontSize: '14px' }}>
                    Faça login para gerenciar o catálogo.
                </p>
                
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#4a5568', fontSize: '14px' }}>E-mail</label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e0', outline: 'none', boxSizing: 'border-box' }}
                            placeholder="fabio@loja.com"
                        />
                    </div>
                    
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#4a5568', fontSize: '14px' }}>Senha</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e0', outline: 'none', boxSizing: 'border-box' }}
                            placeholder="********"
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        style={{ 
                            width: '100%', padding: '12px', backgroundColor: '#3182ce', color: '#fff', 
                            border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '16px', 
                            cursor: loading ? 'not-allowed' : 'pointer', marginTop: '10px', transition: '0.2s'
                        }}
                    >
                        {loading ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}