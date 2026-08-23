import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import ProductForm from './components/ProductForm';
import Dashboard from './components/Dashboard';
import Vitrine from './components/Vitrine';
import MarketingManager from './components/MarketingManager';

function App() {
    const [currentScreen, setCurrentScreen] = useState('form'); 
    const [selectedProductForMarketing, setSelectedProductForMarketing] = useState(null);

    // ==========================================
    // CACHE DE ESTADO GLOBAL
    // ==========================================
    const [globalProducts, setGlobalProducts] = useState([]);
    const [isLoadingGlobal, setIsLoadingGlobal] = useState(true);

    // Busca todas as telas
    const fetchGlobalProducts = async () => {
        setIsLoadingGlobal(true);
        try {
            const response = await fetch('/api/products');
            const data = await response.json();
            setGlobalProducts(data);
        } catch (error) {
            console.error("Erro ao carregar estoque:", error);
        } finally {
            setIsLoadingGlobal(false);
        }
    };

    // Rode apenas quando o site abrir
    useEffect(() => {
        fetchGlobalProducts();
    }, []);
    // ==========================================

    const handleProductCreated = (novoProduto) => {
        setSelectedProductForMarketing(novoProduto); 
        setCurrentScreen('marketing');               
        
        
        fetchGlobalProducts();
    };

    return (
        <div>
            <Toaster position="bottom-right" reverseOrder={false} />

            <nav style={{ 
                backgroundColor: '#1a202c', padding: '0 30px', display: 'flex', 
                justifyContent: 'space-between', alignItems: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)', minHeight: '60px'
            }}>
                <div style={{ display: 'flex', gap: '20px', height: '100%' }}>
                    <button 
                        onClick={() => setCurrentScreen('form')}
                        style={{
                            backgroundColor: 'transparent', color: currentScreen === 'form' ? '#63b3ed' : '#a0aec0',
                            border: 'none', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer',
                            borderBottom: currentScreen === 'form' ? '3px solid #63b3ed' : '3px solid transparent',
                            padding: '20px 0'
                        }}
                    >
                        Cadastrar Estoque
                    </button>

                    <button 
                        onClick={() => setCurrentScreen('marketing')}
                        style={{
                            backgroundColor: 'transparent', color: currentScreen === 'marketing' ? '#d69e2e' : '#a0aec0',
                            border: 'none', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer',
                            borderBottom: currentScreen === 'marketing' ? '3px solid #d69e2e' : '3px solid transparent',
                            padding: '20px 0'
                        }}
                    >
                        Marketing Automatizado
                    </button>

                    <button 
                        onClick={() => setCurrentScreen('dashboard')}
                        style={{
                            backgroundColor: 'transparent', color: currentScreen === 'dashboard' ? '#63b3ed' : '#a0aec0',
                            border: 'none', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer',
                            borderBottom: currentScreen === 'dashboard' ? '3px solid #63b3ed' : '3px solid transparent',
                            padding: '20px 0'
                        }}
                    >
                        Painel de Controle
                    </button>
                </div>

                <button 
                    onClick={() => setCurrentScreen('vitrine')}
                    style={{
                        backgroundColor: currentScreen === 'vitrine' ? '#2f855a' : '#38a169', 
                        color: '#fff', border: 'none', borderRadius: '20px', 
                        padding: '8px 20px', fontSize: '14px', fontWeight: 'bold', 
                        cursor: 'pointer', transition: 'background-color 0.3s'
                    }}
                >
                    Minha Loja
                </button>
            </nav>

            <main style={{ padding: currentScreen === 'vitrine' ? '0' : '20px' }}>
                {currentScreen === 'form' && <ProductForm onProductCreated={handleProductCreated} />}
                
                {currentScreen === 'marketing' && <MarketingManager selectedProduct={selectedProductForMarketing} />}
                
                {currentScreen === 'marketing' && (
                    <MarketingManager 
                        selectedProduct={selectedProductForMarketing} 
                        products={globalProducts}
                        refreshData={fetchGlobalProducts}
                    />
                )}
                
                {/* A memória cache para as telas filhas */}
                {currentScreen === 'dashboard' && (
                    <Dashboard 
                        products={globalProducts} 
                        loading={isLoadingGlobal} 
                        refreshData={fetchGlobalProducts} 
                    />
                )}
                
                {currentScreen === 'vitrine' && (
                    <Vitrine 
                        products={globalProducts} 
                        loading={isLoadingGlobal} 
                    />
                )}
            </main>
        </div>
    );
}

const rootElement = document.getElementById('app');
if (rootElement) {
    const root = createRoot(rootElement);
    root.render(<App />);
}