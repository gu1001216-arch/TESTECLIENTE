# Guia Rápido de Edição

## 📝 Arquivo Principal para Editar

**Caminho:** `client/src/pages/Home.tsx`

Este é o único arquivo que você precisa editar para personalizar o site para cada cliente.

## ⚡ Edições Essenciais (5 Minutos)

### 1. Informações Básicas da Empresa

Procure por: `const empresaInfo = {`

```javascript
nome: "Nome da Empresa Aqui",
slogan: "Slogan da empresa",
descricao: "Texto sobre a empresa...",
telefone: "(11) 99999-9999",
email: "contato@empresa.com.br",
endereco: "Rua Exemplo, 123 - Cidade/UF",
horario: "Segunda a Sexta: 8h às 18h",
whatsapp: "5511999999999", // Sem espaços ou caracteres
instagram: "@empresa",
facebook: "empresa",
```

### 2. Serviços

Procure por: `const servicos = [`

```javascript
{
  titulo: "Nome do Serviço",
  descricao: "Descrição do serviço oferecido",
  icone: "⚡" // Emoji
},
```

**Adicionar mais serviços:** Copie e cole o bloco acima, separando por vírgula.

### 3. Depoimentos

Procure por: `const depoimentos = [`

```javascript
{
  nome: "Nome do Cliente",
  texto: "Comentário do cliente sobre o serviço",
  avaliacao: 5 // Número de 1 a 5
},
```

### 4. Imagens

Procure por: `const imagens = {`

```javascript
hero: "URL_DA_IMAGEM_PRINCIPAL",
servicos: "URL_DA_IMAGEM_SERVICOS",
sobre: "URL_DA_IMAGEM_SOBRE",
contato: "URL_DA_IMAGEM_CONTATO",
depoimentos: "URL_DA_IMAGEM_DEPOIMENTOS",
```

**Como obter URLs de imagens:**
1. Faça upload em [Imgur.com](https://imgur.com) (gratuito)
2. Clique com botão direito na imagem → "Copiar endereço da imagem"
3. Cole no lugar da URL

## 🎨 Personalização Avançada (Opcional)

### Alterar Cores

**Arquivo:** `client/src/index.css`

Procure por: `:root {`

```css
--primary: oklch(0.58 0.08 160); /* Cor principal */
--accent: oklch(0.68 0.12 45); /* Cor de destaque */
--background: oklch(0.98 0.01 85); /* Cor de fundo */
```

Use [oklch.com](https://oklch.com) para converter cores hexadecimais.

### Alterar Título da Página

**Arquivo:** `client/index.html`

Procure por: `<title>Template Empresas Local</title>`

Substitua por: `<title>Nome da Empresa</title>`

## ✅ Checklist de Edição

Antes de publicar, verifique se você editou:

- [ ] Nome da empresa
- [ ] Telefone e e-mail
- [ ] Endereço completo
- [ ] Horário de funcionamento
- [ ] WhatsApp (formato correto: 5511999999999)
- [ ] Pelo menos 3 serviços
- [ ] Pelo menos 2 depoimentos
- [ ] Imagem principal (hero)
- [ ] Título da página no HTML

## 🚀 Como Publicar

1. Salve todas as alterações no arquivo `Home.tsx`
2. Clique no botão **"Publish"** no canto superior direito
3. Escolha um domínio
4. Aguarde a publicação
5. Compartilhe o link com o cliente

## 🆘 Problemas Comuns

### Site não atualiza após editar

- Certifique-se de salvar o arquivo (`Ctrl+S` ou `Cmd+S`)
- Recarregue a página com `Ctrl+Shift+R` (ou `Cmd+Shift+R`)

### Imagem não aparece

- Verifique se a URL termina com `.jpg`, `.png` ou `.webp`
- Teste a URL abrindo em uma nova aba do navegador
- Certifique-se de que a imagem está hospedada publicamente

### WhatsApp não funciona

- Formato correto: `5511999999999` (código do país + DDD + número)
- Sem espaços, parênteses ou hífens
- Exemplo: `55` (Brasil) + `11` (São Paulo) + `987654321`

### Texto quebrado ou com erro

- Mantenha sempre as aspas ao redor dos textos
- Se o texto contém aspas, use `\"` para escapá-las
- Exemplo: `"Empresa \"Top\" da região"`

## 📞 Onde Encontrar Informações do Cliente

Para empresas do Google Maps sem site:

1. Abra o perfil da empresa no Google Maps
2. Copie: nome, endereço, telefone, horário
3. Veja as avaliações para usar como depoimentos
4. Baixe fotos do perfil para usar no site
5. Verifique redes sociais linkadas (Instagram, Facebook)

## 💡 Dicas Profissionais

- **Use fotos reais** da empresa sempre que possível
- **Depoimentos autênticos** têm mais credibilidade
- **Mantenha textos concisos** — 2-3 frases por descrição
- **Teste em mobile** — a maioria dos acessos vem de celular
- **Atualize regularmente** — horários, telefones, serviços

---

**Tempo estimado de personalização completa: 15-30 minutos por cliente**
