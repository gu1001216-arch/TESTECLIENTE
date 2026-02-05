# Guia de Replicação Rápida - Landing Pages

Este modelo foi preparado para que você possa criar e hospedar sites para novos clientes em minutos.

## 1. Estrutura do Projeto
- `client/src/content.json`: Contém todos os textos e links de imagens do site.
- `client/public/admin/`: Contém o painel onde o cliente pode editar o site visualmente.

## 2. Como Replicar para um Novo Cliente

### Opção A: Via GitHub (Recomendado para Escala)
1. Crie um novo repositório no GitHub usando este projeto como base.
2. Conecte o repositório ao **Netlify**.
3. No Netlify, vá em **Site Settings > Identity** e ative o "Netlify Identity".
4. Ative o "Git Gateway" em **Services**.
5. Convide o e-mail do seu cliente em **Identity > Invite users**.
6. O cliente poderá acessar `seusite.com/admin` para editar tudo!

### Opção B: Via Netlify Drop (Rápido e Manual)
1. Edite o arquivo `client/src/content.json` com os dados do novo cliente.
2. Rode o comando `pnpm run build`.
3. Arraste a pasta `dist/public` para o Netlify Drop.

## 3. Dicas de Venda
- **Hospedagem Grátis**: Como o site é estático, você pode oferecer hospedagem gratuita para o cliente (custo zero para você).
- **Painel de Edição**: Venda o acesso ao `/admin` como um diferencial competitivo.
- **Velocidade**: Sites estáticos carregam instantaneamente, o que é ótimo para anúncios (Google Ads/Meta Ads).
