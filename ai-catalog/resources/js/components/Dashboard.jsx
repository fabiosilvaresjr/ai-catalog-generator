import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function Dashboard({ products, loading, refreshData }) {
    const [searchTerm, setSearchTerm] = useState('');

    const handleDelete = async (id) => {
        if (!window.confirm('Tem certeza que deseja excluir este produto do estoque?')) {
            return;
        }

        const toastId = toast.loading('Excluindo produto...');
        try {
            const response = await fetch(`/api/products/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error('Erro ao excluir o produto.');
            }

            toast.success('Produto excluído com sucesso!', { id: toastId });
            
            // Atualiza o cache global do App.jsx
            if (refreshData) {
                refreshData();
            }
        } catch (err) {
            toast.error(err.message || 'Erro ao processar exclusão.', { id: toastId });
        }
    };

    const filteredProducts = products.filter(product => {
        const term = searchTerm.toLowerCase();
        const nameMatch = product.name?.toLowerCase().includes(term);
        const categoryMatch = product.category?.toLowerCase().includes(term);
        return nameMatch || categoryMatch;
    });

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '60px', color: '#718096', fontFamily: 'sans-serif' }}>
                <p style={{ fontSize: '18px' }}>Carregando catálogo...</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 20px' }}>
            
            {/* Título com fundo suave e borda */}
            <div style={{ 
                backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', 
                padding: '15px 20px', borderRadius: '8px', marginBottom: '25px' 
            }}>
                <h1 style={{ textAlign: 'center', color: '#2d3748', margin: 0, fontSize: '22px' }}>
                    Painel de Controle - Estoque
                </h1>
            </div>

            {/* Barra de Pesquisa */}
            <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'center' }}>
                <input 
                    type="text"
                    placeholder="Pesquisar por nome ou categoria..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        width: '100%', maxWidth: '500px', padding: '12px 20px',
                        borderRadius: '25px', border: '1px solid #cbd5e0',
                        fontSize: '15px', outline: 'none', backgroundColor: '#fff'
                    }}
                />
            </div>

            {filteredProducts.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#a0aec0', marginTop: '50px' }}>
                    <p style={{ fontSize: '16px' }}>Nenhum produto encontrado no estoque.</p>
                </div>
            ) : (
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                    gap: '20px' 
                }}>
                    {filteredProducts.map((product) => {
                        const oldCopy = product.ai_generated_catalog && product.ai_generated_catalog !== 'Nenhuma copy gerada.' 
                            ? product.ai_generated_catalog 
                            : null;
                            
                        const latestCopy = product.marketing_copys && product.marketing_copys.length > 0
                            ? product.marketing_copys[0].ai_generated_text
                            : oldCopy;

                        return (
                            <div 
                                key={product.id}
                                style={{
                                    backgroundColor: '#fff', border: '1px solid #e2e8f0',
                                    borderRadius: '8px', padding: '20px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.04)',
                                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between'
                                }}
                            >
                                <div>
                                    {/* Thumbnail e Cabeçalho agrupados */}
                                    <div style={{ display: 'flex', gap: '15px', marginBottom: '12px', alignItems: 'center' }}>
                                        {/* Quadrado da Imagem */}
                                        <div style={{ 
                                            width: '50px', height: '50px', borderRadius: '8px', 
                                            backgroundColor: '#edf2f7', overflow: 'hidden', flexShrink: 0,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            border: '1px solid #e2e8f0'
                                        }}>
                                            {product.image_path ? (
                                                <img src={`/storage/${product.image_path}`} alt="thumb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            ) : (
                                                <span style={{ fontSize: '20px' }}>📦</span>
                                            )}
                                        </div>

                                        {/* Título e Categoria */}
                                        <div style={{ flexGrow: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <h3 style={{ 
                                                margin: 0, color: '#2b6cb0', fontSize: '18px', 
                                                fontWeight: 'bold', lineHeight: '1.3', paddingRight: '10px' 
                                            }}>
                                                {product.name}
                                            </h3>
                                            <span style={{ 
                                                backgroundColor: '#edf2f7', padding: '4px 10px', 
                                                borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', 
                                                color: '#4a5568', flexShrink: 0 
                                            }}>
                                                {product.category}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div style={{ marginBottom: '15px' }}>
                                        <p style={{ fontSize: '12px', fontWeight: 'bold', color: '#718096', margin: '0 0 4px 0', textTransform: 'uppercase' }}>
                                            Características:
                                        </p>
                                        <p style={{ fontSize: '13px', color: '#4a5568', margin: 0, fontStyle: 'italic' }}>
                                            "{product.features}"
                                        </p>
                                    </div>

                                    {latestCopy && (
                                        <div style={{ 
                                            backgroundColor: '#f7fafc', borderLeft: '3px solid #38a169', 
                                            padding: '10px', borderRadius: '0 4px 4px 0', marginBottom: '15px' 
                                        }}>
                                            <p style={{ fontSize: '11px', fontWeight: 'bold', color: '#2f855a', margin: '0 0 4px 0', textTransform: 'uppercase' }}>
                                                Copy IA:
                                            </p>
                                            <p style={{ fontSize: '12px', color: '#2d3748', margin: 0, lineHeight: '1.4' }}>
                                                {latestCopy.length > 120 ? `${latestCopy.substring(0, 120)}...` : latestCopy}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '15px', borderTop: '1px solid #edf2f7', paddingTop: '12px' }}>
                                    <button 
                                        onClick={() => handleDelete(product.id)}
                                        style={{
                                            backgroundColor: '#fff', color: '#e53e3e', border: '1px solid #feb2b2',
                                            borderRadius: '4px', padding: '6px 12px', cursor: 'pointer',
                                            fontSize: '13px', fontWeight: 'bold', transition: 'all 0.2s'
                                        }}
                                        onMouseOver={(e) => { e.target.style.backgroundColor = '#fff5f5'; e.target.style.borderColor = '#e53e3e'; }}
                                        onMouseOut={(e) => { e.target.style.backgroundColor = '#fff'; e.target.style.borderColor = '#feb2b2'; }}
                                    >
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}