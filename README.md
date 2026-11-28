# DonaFrost — Landing Page

Landing page da DonaFrost (comida caseira congelada) feita em **React + Vite + TypeScript**, seguindo os guias e o layout do Figma da disciplina de Desenvolvimento Web (2º bimestre).
O formulário de contato dispara e-mail por uma **Netlify Function** (`netlify/functions/send-email.ts`) usando **Nodemailer** + SMTP do Gmail.

## O que tem no projeto

| Seção | Onde está |
| --- | --- |
| Header + menu mobile (useState + useEffect) | `src/components/Header.tsx` |
| Botão reutilizável | `src/components/Button.tsx` |
| Hero, Soluções, Depoimentos, Planos | `src/pages/Home.tsx` |
| **Desafio Parte 4** — componente `Card` | `src/components/Card.tsx` |
| **Desafio Parte 4** — nome da aplicação e favicon | `index.html` (título "DonaFrost") e `public/favicon.svg` |
| **Desafio Parte 5** — componente `TestimonialCard` (texto, foto e nº de estrelas por props) | `src/components/TestimonialCard.tsx` |
| Contato (formulário + fetch) | `src/components/Contact.tsx` e `src/services/sendContactEmail.ts` |
| Footer | `src/components/Footer.tsx` |
| Função de e-mail | `netlify/functions/send-email.ts` |
| Configuração da Netlify | `netlify.toml` |
| Estilos (um CSS por seção) | `src/styles/` |

Responsividade: mobile primeiro, com o layout de desktop a partir de 1280px (`@media (width >= 1280px)`), igual aos guias.

---

## 1. Rodar no seu computador

Precisa do **Node.js 22** ou mais novo.

```bash
npm install
npm run dev          # só o site (o formulário não envia e-mail aqui)
```

Para testar **com o envio de e-mail**, crie o arquivo `.env` (passo 2) e rode:

```bash
npx netlify dev
```

Abra **http://localhost:8888** e envie o formulário. O e-mail chega no endereço que estiver em `CONTACT_EMAIL`.

---

## 2. Senha de App do Gmail (para o SMTP)

O Gmail não aceita a senha normal da conta. É preciso gerar uma **Senha de App**:

1. Acesse **myaccount.google.com → Segurança** e ative a **Verificação em duas etapas** (se ainda não estiver ativa).
2. Acesse **myaccount.google.com/apppasswords**, dê um nome (ex.: `DonaFrost`) e clique em **Criar**.
3. Copie a senha de 16 letras (ela só aparece uma vez).

Copie o `.env.example` para `.env` e preencha:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=seu-email@gmail.com
SMTP_PASS=a-senha-de-app-sem-espacos
CONTACT_EMAIL=seu-email@gmail.com
ALLOWED_ORIGIN=
```

> ⚠️ O `.env` **nunca** vai para o GitHub (já está no `.gitignore`).

---

## 3. Subir para o GitHub

Crie um repositório **vazio** no GitHub (ex.: `dona-frost`) e, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Landing page DonaFrost com contato, footer e Netlify Functions"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/dona-frost.git
git push -u origin main
```

> Se preferir colocar o projeto dentro de outro repositório (numa subpasta), adicione no `netlify.toml`, dentro de `[build]`, a linha `base = "caminho/da/pasta"`.

---

## 4. Publicar na Netlify

1. Entre em **app.netlify.com** com a conta do GitHub.
2. **Add new project → Import an existing project → GitHub** e escolha o repositório.
3. As configurações de build vêm do `netlify.toml` (não precisa mudar nada). Escolha o nome do site e clique em **Deploy**.
4. Vá em **Project configuration → Environment variables** e cadastre as mesmas variáveis do `.env`:
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`
   - `CONTACT_EMAIL` = **o SEU e-mail** (por enquanto!)
   - `ALLOWED_ORIGIN` = a URL do site (ex.: `https://dona-frost.netlify.app`)
5. Em **Deploys → Trigger deploy → Deploy site** (variável nova só vale depois de um novo deploy).
6. Abra o site publicado, envie o formulário e confira se o e-mail chegou na **sua** caixa.

---

## 5. Entrega (cuidado com o e-mail do professor!)

O professor desconta **0,5** para cada e-mail de teste que chegar na caixa dele. Por isso:

1. Faça **todos os testes** com `CONTACT_EMAIL` apontando para o seu e-mail.
2. Quando estiver tudo certo, troque **só na Netlify** a variável `CONTACT_EMAIL` para `sandro.ramos@prof.unipar.br`.
3. Faça **Trigger deploy** de novo.
4. **Não envie mais nenhum teste** pelo formulário depois disso.
5. Entregue o link do site na Netlify e o link do repositório no GitHub.

---

## Como a função de e-mail funciona (resumo)

1. O formulário (`Contact.tsx`) faz `fetch("/api/send-email", { method: "POST", body: JSON })`.
2. O `netlify.toml` redireciona `/api/*` para `/.netlify/functions/*`.
3. A função `send-email.ts`:
   - responde `204` ao preflight `OPTIONS` e `405` para métodos que não são `POST`;
   - valida o JSON (`400`), campos obrigatórios e formato do e-mail (`422`);
   - ignora envios com o campo "isca" (honeypot) preenchido, que só robôs de spam preenchem;
   - envia o e-mail com o Nodemailer usando as variáveis de ambiente (`200`) ou devolve `500` se o SMTP falhar.
4. O formulário mostra "Enviando...", depois a mensagem de sucesso ou de erro.
