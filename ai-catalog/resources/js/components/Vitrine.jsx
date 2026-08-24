import React from 'react';

export default function Vitrine({ products, loading }) {
    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '60px', color: '#718096', fontFamily: 'sans-serif' }}>
                <p style={{ fontSize: '18px' }}>Carregando produtos da loja...</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', padding: '40px 20px' }}>
            
            {/* Cabeçalho da Loja */}
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <h1 style={{ color: '#1a202c', fontSize: '32px', margin: '0 0 10px 0', fontWeight: '800' }}>
                    Terere_cb
                </h1>
                <p style={{ color: '#718096', fontSize: '16px', margin: 0 }}>
                    A tradição do campo direto para a sua garrafa.
                </p>
            </div>

            {products.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#a0aec0', marginTop: '40px' }}>
                    <p style={{ fontSize: '16px' }}>Nenhum produto em exibição no momento.</p>
                </div>
            ) : (
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                    gap: '30px' 
                }}>
                    {products.map((product) => {
                        const displayCopy = (product.marketing_copys && product.marketing_copys.length > 0)
                            ? product.marketing_copys[product.marketing_copys.length - 1].ai_generated_text
                            : (product.ai_generated_catalog && product.ai_generated_catalog !== 'Nenhuma copy gerada.'
                                ? product.ai_generated_catalog
                                : product.features);

                        return (
                            <div 
                                key={product.id}
                                style={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '12px',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    transition: 'transform 0.2s, box-shadow 0.2s'
                                }}
                            >
                                {/* Renderização da Imagem com Fallback */}
                                <div style={{ 
                                    height: '200px', backgroundColor: '#e2e8f0', 
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', 
                                    overflow: 'hidden' 
                                }}>
                                    {product.image_path ? (
                                        <img 
                                            src={`/storage/${product.image_path}`} 
                                            alt={product.name} 
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    ) : (
                                        <div style={{ textAlign: 'center', color: '#a0aec0' }}>
                                            <span style={{ fontSize: '40px' }}>📦</span>
                                            <p style={{ margin: '5px 0 0 0', fontSize: '14px', fontWeight: 'bold' }}>Sem foto</p>
                                        </div>
                                    )}
                                </div>

                                {/* Conteúdo do Card */}
                                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                    <span style={{ 
                                        color: '#2b6cb0', fontSize: '12px', fontWeight: 'bold', 
                                        textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', display: 'block'
                                    }}>
                                        {product.category}
                                    </span>

                                    <h3 style={{ 
                                        margin: '0 0 12px 0', color: '#1a202c', fontSize: '18px', 
                                        fontWeight: '700', lineHeight: '1.3'
                                    }}>
                                        {product.name}
                                    </h3>

                                    <div style={{ 
                                        fontSize: '14px', color: '#4a5568', lineHeight: '1.6', 
                                        flexGrow: 1, marginBottom: '20px',
                                        maxHeight: '110px', overflowY: 'auto', paddingRight: '5px',
                                        whiteSpace: 'pre-wrap'
                                    }}>
                                        {displayCopy}
                                    </div>

                                    <div style={{ marginTop: 'auto' }}>
                                        <button 
                                            style={{
                                                width: '100%', padding: '12px', backgroundColor: '#38a169', color: '#fff',
                                                border: 'none', borderRadius: '6px', fontSize: '15px', fontWeight: 'bold',
                                                cursor: 'pointer', transition: 'background-color 0.2s'
                                            }}
                                            onMouseOver={(e) => e.target.style.backgroundColor = '#2f855a'}
                                            onMouseOut={(e) => e.target.style.backgroundColor = '#38a169'}
                                        >
                                            Adicionar ao Carrinho
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}