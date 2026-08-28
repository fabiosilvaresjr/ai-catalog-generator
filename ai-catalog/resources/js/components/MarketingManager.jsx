import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function MarketingManager({ selectedProduct, products = [], refreshData }) {
    const [activeProduct, setActiveProduct] = useState(selectedProduct || null);
    const [promptContext, setPromptContext] = useState('');
    const [loading, setLoading] = useState(false);
    const [generatedCopy, setGeneratedCopy] = useState(null);
    const [editableText, setEditableText] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (selectedProduct) setActiveProduct(selectedProduct);
    }, [selectedProduct]);

    useEffect(() => {
        setGeneratedCopy(null);
        setEditableText('');
        setPromptContext('');
    }, [activeProduct]);

    const handleGenerate = async (e) => {
        e.preventDefault();
        if (!activeProduct) return;

        setLoading(true);
        const toastId = toast.loading('A IA está escrevendo sua copy...');

        try {
            const response = await fetch('/api/marketing-copys', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 
                    'Accept': 'application/json', 
                    'Authorization': `Bearer ${localStorage.getItem('auth_token')}` 
                },
                body: JSON.stringify({
                    product_id: activeProduct.id,
                    target_platform: 'Geral',
                    prompt_context: promptContext
                })
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.mensagem || 'Erro ao gerar copy.');

            setGeneratedCopy(data.dados);
            setEditableText(data.dados.ai_generated_text);
            toast.success('Marketing gerado com sucesso!', { id: toastId });
            
            if (refreshData) refreshData(); // Atualiza o Dashboard nos bastidores!

        } catch (err) {
            toast.error(err.message, { id: toastId });
        } finally {
            setLoading(false);
        }
    };

    const handleSaveEdit = async () => {
        if (!generatedCopy) return;
        const toastId = toast.loading('Salvando alterações...');
        try {
            const response = await fetch(`/api/marketing-copys/${generatedCopy.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({ ai_generated_text: editableText })
            });

            if (!response.ok) throw new Error('Erro ao salvar a edição.');
            toast.success('Texto atualizado no banco de dados!', { id: toastId });
            
            if (refreshData) refreshData(); // Atualiza o Dashboard nos bastidores!
        } catch (err) {
            toast.error(err.message, { id: toastId });
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(editableText);
        setCopied(true);
        toast.success('Copiado para a área de transferência!');
        setTimeout(() => setCopied(false), 2000); 
    };

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', fontFamily: 'sans-serif' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ color: '#2d3748', margin: '0 0 10px 0', fontSize: '24px' }}>Central de IA Marketing</h1>
                <p style={{ color: '#718096', margin: 0 }}>Gere descrições de alta conversão para o seu catálogo.</p>
            </div>

            <div style={{ marginBottom: '30px', padding: '20px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold', color: '#4a5568' }}>
                    1. Selecione um produto do estoque:
                </label>
                <select 
                    value={activeProduct ? activeProduct.id : ''} 
                    onChange={(e) => setActiveProduct(products.find(p => p.id === parseInt(e.target.value)) || null)}
                    style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #cbd5e0', fontSize: '15px', backgroundColor: '#fff', cursor: 'pointer' }}
                >
                    <option value="">-- Clique para escolher um produto --</option>
                    {products.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.category})</option>
                    ))}
                </select>
            </div>

            {!activeProduct ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#a0aec0', border: '2px dashed #e2e8f0', borderRadius: '8px' }}>
                    <p style={{ fontSize: '16px' }}>Selecione um produto acima para liberar as ferramentas de IA.</p>
                </div>
            ) : (
                <div style={{ animation: 'fadeIn 0.5s' }}>
                    <div style={{ backgroundColor: '#edf2f7', padding: '15px', borderRadius: '8px', marginBottom: '20px', borderLeft: '4px solid #4299e1' }}>
                        <p style={{ margin: 0, fontSize: '13px', color: '#4a5568', lineHeight: '1.5' }}>
                            <strong>Características Base:</strong> {activeProduct.features}
                        </p>
                    </div>
                    
                    <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <label style={{ marginBottom: '5px', fontWeight: 'bold', color: '#4a5568' }}>2. Direcionamento para a IA (Opcional):</label>
                            <textarea 
                                value={promptContext} onChange={(e) => setPromptContext(e.target.value)} rows="3"
                                placeholder="Ex: Focar na promoção de dia dos pais, usar tom divertido, destacar que o frete é grátis..."
                                style={{ width: '100%', padding: '12px', border: '1px solid #cbd5e0', borderRadius: '6px', resize: 'vertical' }}
                            />
                        </div>

                        <button 
                            type="submit" disabled={loading}
                            style={{ padding: '14px', backgroundColor: loading ? '#cbd5e0' : '#38a169', color: '#fff', border: 'none', borderRadius: '6px', cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 'bold', fontSize: '16px' }}
                        >
                            {loading ? 'Pensando...' : 'Gerar Copy de Vendas'}
                        </button>
                    </form>

                    {generatedCopy && (
                        <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                <h3 style={{ color: '#2b6cb0', margin: 0 }}>Resultado Otimizado:</h3>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button onClick={handleSaveEdit} style={{ padding: '8px 12px', backgroundColor: '#d69e2e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}>
                                        Salvar Edição
                                    </button>
                                    <button onClick={handleCopy} style={{ padding: '8px 12px', backgroundColor: copied ? '#28a745' : '#4a5568', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}>
                                        {copied ? 'Copiado! ✓' : '📋 Copiar'}
                                    </button>
                                </div>
                            </div>
                            <textarea 
                                value={editableText} onChange={(e) => setEditableText(e.target.value)} rows="12"
                                style={{ width: '100%', padding: '15px', border: '1px solid #cbd5e0', borderRadius: '4px', resize: 'vertical', fontFamily: 'inherit', fontSize: '15px', lineHeight: '1.6', color: '#2d3748', backgroundColor: '#f8fafc' }}
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}