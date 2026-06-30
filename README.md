# Connect — Agência de Marketing Digital

Site institucional da Connect, agência de marketing digital especialista em tráfego pago, posicionamento digital, copywriting e design para PMEs no Brasil e exterior.

## 🚀 Tecnologias

- **Next.js 16** (App Router, Turbopack)
- **TypeScript 5**
- **Tailwind CSS 4** + **shadcn/ui** (New York style)
- **Framer Motion** (animações e scroll effects)
- **EmailJS** (formulário de contato)
- **React Context** (sistema multilíngue PT/EN/ES)

## 📋 Pré-requisitos

- Node.js 18+ ou Bun
- Conta no [EmailJS](https://www.emailjs.com/) (para o formulário)

## ⚙️ Configuração

1. Clone o repositório:
```bash
git clone https://github.com/SEU_USUARIO/SEU_REPO.git
cd SEU_REPO
```

2. Instale as dependências:
```bash
bun install
# ou
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```
Edite `.env` com suas chaves do EmailJS.

4. Rode o projeto:
```bash
bun run dev
# ou
npm run dev
```

Acesse `http://localhost:3000`

## 🌍 Multilíngue

O site suporta 3 idiomas (Português, English, Español) via React Context. As traduções estão em `src/components/language-context.tsx`.

## 📧 Formulário de Contato

O formulário usa EmailJS para enviar emails diretamente do frontend. Configure:
1. Crie conta em emailjs.com
2. Conecte seu provedor de email
3. Crie um template com as variáveis: `{{name}}`, `{{email}}`, `{{phone}}`, `{{social}}`, `{{company}}`, `{{message}}`
4. Cole as chaves no `.env`

## 🎨 Identidade Visual

- **Cor primária:** Ciano `#10e3dc`
- **Tema:** Dark mode
- **Fontes:** Instrument Sans, Instrument Serif, JetBrains Mono

## 📦 Deploy na Vercel

1. Faça push para o GitHub
2. Acesse vercel.com e importe o repositório
3. Configure as variáveis de ambiente na Vercel
4. Deploy automático

## 📄 Licença

Proprietário — Connect Agência de Marketing Digital
