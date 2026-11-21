# AI Catalog Generator

Um sistema web projetado para automatizar a criação de catálogos de produtos. O usuário insere dados brutos como nome, categoria e características básicas, e o sistema processa essas informações para gerar descrições comerciais persuasivas e otimizadas para SEO.

Este projeto é um laboratório prático para aprofundamento e consolidação de conhecimentos no ecossistema **PHP/Laravel**, aplicando conceitos sólidos de arquitetura MVC, banco de dados relacional e consumo de APIs externas.

## Stack Tecnológica

* **Linguagem:** PHP 8.x
* **Framework:** Laravel
* **Banco de Dados:** PostgreSQL
* **Arquitetura:** MVC e Service Pattern
* **Front-end:** React embutido via Vite
* **Inteligência Artificial:** LLMs Local via Ollama

## Aprendizados e Arquitetura

Vindo de uma base em Java/Spring Boot e Node.js, este projeto tem sido fundamental para mapear e adaptar conceitos de injeção de dependências, ORM e rotas para o padrão Laravel.

**Desafio: IA Local e Independência de Infraestrutura**
Inicialmente usei a API do Gemini para gerar os textos, mas o sistema sofreu com indisponibilidades e restrições de endpoint da API de terceiros (erros 404 e 500).

Para eliminar essa dependência, passei a consumir um LLM local via Ollama. O resultado foi um sistema que funciona offline, sem custo por token, e que mantém o Service Pattern limpo e extensível.

## Funcionalidades atuais

- CRUD de produtos, com upload de imagem (Laravel Storage)
- Geração de descrições de marketing por IA local (Ollama), com várias versões por produto (por exemplo, curta para Instagram e longa para o site)
- Dashboard de histórico com busca em tempo real e botão de copiar
- Edição e exclusão das descrições geradas
- Vitrine pública separada do painel administrativo

## Próximos passos

- Testes automatizados (PHPUnit ou Pest), com mock do serviço de IA
- Processamento da IA em background com filas (Queues e Jobs)
- Autenticação com Laravel Sanctum e controle de acesso por perfil
- `AiService` com provedores alternáveis via `.env` (local ou nuvem)
- Exportação das descrições em PDF
- Containerização da aplicação com Docker

## Interface atual (atualizado em 16/08/2026)

![Formulário](images/Formulario.png)
![Formulário Processando IA](images/FormularioGerando.png)
![Tela com Resultado](images/TelaComResultado.png)
![Dashboard de Histórico](images/HistoricoDashboard.png)
![Pesquisa no Dashboard](images/PesquisaDashboard.png)

---
*Projeto desenvolvido como portfólio técnico e roteiro prático de estudos.*
