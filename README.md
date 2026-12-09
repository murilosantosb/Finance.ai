![Nome da Imagem](./frontend/public/images/site-login.png)

# Finance AI

### Finance AI é uma aplicação web desenvolvida para ajudar no gerenciamento financeiro pessoal, oferecendo um dashboard intuitivo com informações detalhadas sobre saldo, investimentos, receitas, despesas e transações.

## ✨ Funcionalidades

✔️ Autenticação com Google (NextAuth)

✔️ Registro automático de usuário no MongoDB

✔️ Dashboard dinâmico com dados financeiros

✔️ Gráficos interativos para visualização de receitas e despesas

✔️ Listagem de transações

✔️ Relatório financeiro gerado por IA com base nas transações dos últimos 30 dias

✔️ Deploy automático backend via Render

✔️ Deploy automático frontend via Vercel

## 🤖 Relatório financeiro com IA

O Finance AI conta com um assistente de educação financeira que gera relatórios em português a partir das transações cadastradas nos últimos 30 dias. O relatório apresenta receitas, despesas, investimentos, resultados do período e despesas por categoria, além de sugestões compatíveis com os dados disponíveis.

Na aplicação, abra **Relatório IA** para consultar o relatório mais recente ou gerar um novo. Os relatórios gerados são armazenados no MongoDB. A análise depende das movimentações cadastradas e não representa necessariamente o saldo atual ou o dinheiro disponível.

O agente usa LangChain e Groq, com o modelo `openai/gpt-oss-20b` por padrão. Para habilitar a funcionalidade, configure `GROQ_API_KEY` no arquivo `.env` do backend. Opcionalmente, defina `GROQ_MODEL` para escolher outro modelo disponível na Groq.

## 💻 Tecnologias Utilizadas

Frontend: Next.js 15, React 19, Zod, TypeScript, Sass, Bootstrap

Backend: Node.js, Express, Zod , TypeScript, Mongoose

Banco de Dados: MongoDB

Autenticação: NextAuth

Gráficos: Chart.js

Inteligência artificial: LangChain e Groq

Deploy: Render && Vercel

⚡ Como Rodar o Projeto

1. Clone o repositório
   
```bash
git clone https://github.com/murilosantosb/finance-ai.git
cd finance-ai
```

2. Instale as dependências

```bash
npm install
```
3. Configure as variáveis de ambiente
Crie um arquivo .env.local na raiz do projeto e adicione:

```bash
NEXTAUTH_URL=http://localhost:3000
MONGODB_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

4. Execute o projeto

```bash
npm run dev
```

## 🚀 Deploy

**O projeto está hospedado no Render. Para acessar a versão online, visite:
Finance AI - Live Demo**

## 🌟 Contribuição

**Sinta-se à vontade para abrir uma issue ou enviar um pull request com melhorias!**

**Feito com ❤️ por Murilo**
