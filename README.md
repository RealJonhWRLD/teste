🥤 Sheyraf Açaí — Delivery e Carrinho

Aplicativo de delivery especializado em açaí, com carrinho de compras, checkout simplificado e integração via WhatsApp.
Oferece também um painel administrativo local para cadastro de produtos, categorias, toppings, variações e gestão de pedidos.

✨ Funcionalidades
👤 Cliente

📖 Catálogo de produtos com tamanhos e adicionais (toppings).

🛒 Carrinho dinâmico (adicionar/remover/editar itens).

📍 Checkout com endereço de entrega.

📲 Envio do pedido direto para o WhatsApp da loja.

🛠️ Administrador

➕ Cadastro/edição de produtos e categorias.

🧩 Gerenciamento de variações e toppings.

📦 Painel para visualizar e organizar pedidos.

## 🖼️ Screenshots
## Tela inicial / Catálogo
<img width="1919" height="922" alt="dash" src="https://github.com/user-attachments/assets/74875be7-26b2-4b1b-83ce-49555a812e29" />
<img width="1903" height="908" alt="2" src="https://github.com/user-attachments/assets/f6022cf3-619a-4cb7-8216-ebfb289465f9" />

## Carrinho
<img width="1910" height="912" alt="3" src="https://github.com/user-attachments/assets/d5ec252a-13d7-4e37-8e7c-4edc402c3cd2" />

## Painel Admin

<img width="1911" height="921" alt="4" src="https://github.com/user-attachments/assets/379c04da-638e-4f6d-958f-450dab88e7c7" />


## Tecnologias

Frontend:   React + Vite + TailwindCSS + shadcn/ui

Backend: Node.js  + Express

Banco de dados: PostgreSQL (via Prisma ou pg)

## Integrações:

WhatsApp (link direto para envio de pedidos)

Futuro: Mercado Pago / outros gateways

## Como rodar o projeto
 Clone o repositório
git clone https://github.com/pxdroarth/sheyraf-acai.git
cd sheyraf-acai

## Instale as dependências
npm install

## Configure o ambiente

Crie o arquivo .env a partir do .env.example e preencha:

DATABASE_URL=postgres://user:pass@host:5432/sheyraf
PORT=8080
STORE_NAME="Sheyraf Açaí"
WHATSAPP_NUMBER="+55XXXXXXXXXX"
PAYMENT_PROVIDER=none

## Rode o projeto
npm run dev

## Roadmap

 Integração com Mercado Pago para pagamentos online.

 Integração futura com Chatbot WhatsApp para pedidos automáticos.

 Histórico de pedidos e relatórios para o admin.

 Deploy na nuvem (Railway/Render/Vercel).

👨‍💻 Autor

Pedro Arthur (pxdroarth)
## Contato via GitHub

## Licença

Este projeto está licenciado sob a MIT License — sinta-se livre para usar e modificar.
