# DonaFrost — Landing Page
https://donafrost-pxhx.netlify.app/
-+
Landing page da **DonaFrost**, uma marca fictícia de comida caseira congelada e saudável, entregue em casa.
O projeto foi desenvolvido na disciplina de Desenvolvimento Web (2º bimestre) a partir do layout do Figma e dos guias da disciplina.

O formulário de contato envia e-mails de verdade através de uma **Netlify Function**.

## Tecnologias

- **React 19** + **TypeScript**
- **Vite** (build e servidor de desenvolvimento)
- **CSS puro** com variáveis, CSS nesting e media queries (sem frameworks de estilo)
- **Netlify Functions** + **Nodemailer** (envio de e-mail via SMTP)
- **Netlify** (hospedagem e deploy contínuo a partir do GitHub)

## Seções da página

| Seção | Descrição |
| --- | --- |
| Header | Logo, navegação por âncoras e menu mobile em tela cheia (com trava de rolagem enquanto está aberto) |
| Hero | Chamada principal com botões que levam às seções de planos e soluções |
| Soluções | Três cartões com os diferenciais da DonaFrost |
| Depoimentos | Carrossel infinito em CSS (pausa ao passar o mouse e respeita `prefers-reduced-motion`) |
| Planos | Cartões Básico, Premium (destacado) e Empresarial |
| Contato | Formulário que dispara e-mail pela Netlify Function, com feedback de envio, sucesso e erro |
| Footer | Logo, redes sociais, colunas de links e copyright |

O layout é **mobile first**: a versão de desktop entra a partir de `1280px` (`@media (width >= 1280px)`). No celular o footer muda para o fundo roxo e as colunas ficam empilhadas, como no Figma.

## Componentes

| Componente | Responsabilidade |
| --- | --- |
| `Header` | Navegação e menu mobile (`useState` + `useEffect`) |
| `Button` | Botão reutilizável (primário/secundário, `type`, `disabled`, ícone) |
| `Card` | Cartão da seção Soluções — ícone, título e texto via props |
| `TestimonialCard` | Cartão de depoimento — foto, texto, nome, cargo e quantidade de estrelas (0 a 5) via props |
| `Contact` | Formulário de contato com estados de envio |
| `Footer` | Rodapé montado a partir de listas de links |

### Desafios dos guias

- **Parte Quatro:** componente `Card` (`src/components/Card.tsx`), nome da aplicação ("DonaFrost" no título da aba) e favicon próprio (`public/favicon.svg`).
- **Parte Cinco:** componente `TestimonialCard` (`src/components/TestimonialCard.tsx`), com texto, imagem de perfil e quantidade de estrelas recebidos como parâmetros.

## Envio de e-mail (Netlify Function)

O formulário faz um `POST` para `/api/send-email`. O `netlify.toml` redireciona `/api/*` para `/.netlify/functions/*`, onde roda a função `netlify/functions/send-email.ts`.

A função:

- responde `204` ao preflight `OPTIONS` e `405` para qualquer método que não seja `POST`;
- valida o corpo da requisição: JSON inválido (`400`), campos vazios ou e-mail em formato inválido (`422`);
- escapa o HTML da mensagem antes de montar o e-mail;
- ignora envios em que o campo "isca" (honeypot), invisível para pessoas, venha preenchido — proteção simples contra robôs de spam;
- envia o e-mail com o Nodemailer (`200`) ou retorna `500` se o servidor SMTP falhar, sem expor detalhes do erro.

As credenciais SMTP **nunca** ficam no código: são lidas de variáveis de ambiente.

| Variável | Descrição |
| --- | --- |
| `SMTP_HOST` | Servidor SMTP (ex.: `smtp.gmail.com`) |
| `SMTP_PORT` | Porta SMTP (`587` com STARTTLS) |
| `SMTP_SECURE` | `true` para SSL direto (porta 465), `false` para STARTTLS |
| `SMTP_USER` | Conta que envia os e-mails |
| `SMTP_PASS` | Senha da conta (no Gmail, uma Senha de App) |
| `CONTACT_EMAIL` | Endereço que recebe as mensagens do formulário |
| `ALLOWED_ORIGIN` | URL do site, usada no cabeçalho de CORS |

## Rodando localmente

Requisito: **Node.js 22** ou mais recente.

```bash
git clone https://github.com/pedrohenriquepecuch-dot/DonaFrost.git
cd DonaFrost
npm install
```

Somente o front-end (o formulário não envia e-mail neste modo):

```bash
npm run dev
```

Front-end + Netlify Function: crie um arquivo `.env` na raiz com as variáveis da tabela acima e rode:

```bash
npx netlify dev
```

O site fica disponível em `http://localhost:8888`.

## Estrutura de pastas

```
├── netlify/
│   └── functions/
│       └── send-email.ts     # função de envio de e-mail
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/               # ícones e imagens (SVG)
│   ├── components/           # Header, Button, Card, TestimonialCard, Contact, Footer...
│   ├── pages/
│   │   └── Home.tsx          # monta a página com todas as seções
│   ├── services/
│   │   └── sendContactEmail.ts   # chamada fetch para a função
│   ├── styles/               # um arquivo CSS por seção + variáveis e utilitários
│   ├── utils/
│   └── main.tsx
├── netlify.toml              # build, pasta das functions e redirect /api/*
└── tsconfig.functions.json   # configuração TypeScript das functions
```

## Deploy

O deploy é feito pela Netlify a partir da branch `main` do GitHub. As configurações de build (`npm run build`, pasta `dist`, pasta das functions e redirect) estão no `netlify.toml`. As variáveis de ambiente ficam cadastradas no painel da Netlify.
