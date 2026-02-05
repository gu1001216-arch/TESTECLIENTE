# Guia de Uso - Template para Empresas Locais

## Sobre Este Template

Este é um modelo de site profissional desenvolvido especialmente para empresas locais que desejam ter presença digital. O template foi projetado com foco em **facilidade de edição**, permitindo que você personalize todas as informações da empresa sem necessidade de conhecimentos técnicos avançados.

O design segue a filosofia do **Modernismo Orgânico**, com paleta de cores terrosas (bege, verde sálvia e terracota), formas fluidas, sombras suaves e tipografia elegante. Esta abordagem transmite profissionalismo, confiança e proximidade — características essenciais para empresas que atendem comunidades locais.

## Estrutura do Site

O template inclui todas as seções essenciais para um site de empresa local:

| Seção | Descrição | Objetivo |
|-------|-----------|----------|
| **Cabeçalho/Navegação** | Menu fixo no topo com logo e links | Facilitar navegação entre seções |
| **Hero/Banner Principal** | Apresentação visual impactante com chamada para ação | Capturar atenção e comunicar proposta de valor |
| **Diferenciais** | Grid com 4 principais vantagens competitivas | Destacar o que torna a empresa única |
| **Serviços** | Descrição detalhada dos serviços oferecidos | Informar clientes sobre soluções disponíveis |
| **Sobre a Empresa** | História, valores e equipe | Construir confiança e conexão emocional |
| **Depoimentos** | Avaliações reais de clientes satisfeitos | Fornecer prova social e credibilidade |
| **Contato** | Informações completas para comunicação | Facilitar contato direto com a empresa |
| **Rodapé** | Links rápidos e redes sociais | Reforçar navegação e presença digital |

## Como Editar as Informações

Todas as informações editáveis estão concentradas no arquivo `client/src/pages/Home.tsx`. Siga os passos abaixo para personalizar o site para cada cliente.

### Passo 1: Abrir o Arquivo para Edição

Localize e abra o arquivo no caminho: `client/src/pages/Home.tsx`

Este arquivo contém todo o conteúdo do site organizado em blocos claramente identificados com comentários `EDITAR:`.

### Passo 2: Editar Informações da Empresa

Localize o bloco de código que começa com:

```javascript
// ============================================
// EDITAR: INFORMAÇÕES DA EMPRESA
// ============================================
const empresaInfo = {
```

Aqui você deve substituir os seguintes campos:

| Campo | Descrição | Exemplo |
|-------|-----------|---------|
| `nome` | Nome completo da empresa | "Pizzaria Bella Napoli" |
| `slogan` | Frase de efeito curta | "A melhor pizza da região" |
| `descricao` | Texto descritivo sobre a empresa (2-3 frases) | "Pizzaria artesanal com receitas tradicionais italianas..." |
| `telefone` | Telefone de contato com DDD | "(11) 98765-4321" |
| `email` | E-mail profissional | "contato@bellanapoli.com.br" |
| `endereco` | Endereço completo | "Av. Paulista, 1000 - Bela Vista - São Paulo/SP" |
| `horario` | Horário de funcionamento | "Terça a Domingo: 18h às 23h" |
| `whatsapp` | Número WhatsApp (sem espaços ou caracteres especiais) | "5511987654321" |
| `instagram` | Usuário do Instagram (com ou sem @) | "@bellanapoli" |
| `facebook` | Nome da página no Facebook | "pizzariabellanapoli" |

**Importante:** Mantenha sempre as aspas ao redor dos textos. Se alguma informação não estiver disponível (como Instagram), deixe vazio com aspas: `instagram: ""`

### Passo 3: Editar Serviços Oferecidos

Localize o bloco:

```javascript
// ============================================
// EDITAR: SERVIÇOS OFERECIDOS
// ============================================
const servicos = [
```

Cada serviço possui três campos:

- **titulo**: Nome do serviço
- **descricao**: Explicação detalhada do que é oferecido
- **icone**: Emoji ou símbolo visual (pode usar emojis do sistema ou copiar de sites como [Emojipedia](https://emojipedia.org/))

Você pode adicionar ou remover serviços duplicando ou deletando blocos completos entre `{` e `}`. O template suporta qualquer quantidade de serviços, mas recomendamos entre 3 e 6 para melhor visualização.

**Exemplo de adição de novo serviço:**

```javascript
{
  titulo: "Delivery Rápido",
  descricao: "Entregamos sua pizza quentinha em até 40 minutos.",
  icone: "🛵"
},
```

### Passo 4: Editar Depoimentos de Clientes

Localize o bloco:

```javascript
// ============================================
// EDITAR: DEPOIMENTOS DE CLIENTES
// ============================================
const depoimentos = [
```

Cada depoimento contém:

- **nome**: Nome do cliente (pode usar apenas primeiro nome)
- **texto**: Comentário do cliente (1-2 frases)
- **avaliacao**: Número de estrelas (1 a 5)

Mantenha depoimentos autênticos e relevantes. Se possível, use avaliações reais do Google Maps ou redes sociais da empresa.

### Passo 5: Editar Diferenciais da Empresa

Localize o bloco:

```javascript
// ============================================
// EDITAR: DIFERENCIAIS DA EMPRESA
// ============================================
const diferenciais = [
```

Os diferenciais destacam as principais vantagens competitivas. Cada item possui:

- **titulo**: Nome do diferencial (1-2 palavras)
- **descricao**: Explicação breve
- **icone**: Emoji representativo

Recomendamos manter exatamente 4 diferenciais para o layout funcionar perfeitamente, mas você pode ajustar se necessário.

### Passo 6: Substituir Imagens

Localize o bloco:

```javascript
// ============================================
// EDITAR: URLs DAS IMAGENS
// Substitua pelas URLs das suas imagens
// ============================================
const imagens = {
```

Existem 5 imagens no template:

| Imagem | Onde Aparece | Recomendação |
|--------|--------------|--------------|
| `hero` | Banner principal (primeira tela) | Foto da fachada ou ambiente interno principal |
| `servicos` | Fundo da seção de serviços | Imagem abstrata ou relacionada aos serviços |
| `sobre` | Seção "Sobre Nós" | Foto da equipe ou ambiente de trabalho |
| `contato` | Seção de contato | Foto da localização ou mapa |
| `depoimentos` | Fundo dos depoimentos | Imagem suave e neutra |

**Como substituir as imagens:**

1. **Hospede suas imagens online** usando serviços como:
   - [Imgur](https://imgur.com/) (gratuito, sem cadastro necessário)
   - [ImgBB](https://imgbb.com/) (gratuito)
   - Google Drive (configure compartilhamento público)
   - Servidor próprio da empresa

2. **Copie a URL completa da imagem** (deve terminar com `.jpg`, `.png` ou `.webp`)

3. **Substitua a URL no código**, mantendo as aspas:

```javascript
hero: "https://sua-url-da-imagem.com/foto-fachada.jpg",
```

**Dica:** Use imagens de alta qualidade (mínimo 1920x1080 pixels para hero e sobre) para garantir boa aparência em telas grandes.

## Cores e Identidade Visual

O template usa uma paleta de cores pré-definida que pode ser personalizada editando o arquivo `client/src/index.css`.

### Paleta Atual

A paleta padrão segue o conceito de **Modernismo Orgânico**:

| Cor | Uso | Código |
|-----|-----|--------|
| **Verde Sálvia** | Cor primária (botões, destaques) | `#6B8E7F` |
| **Terracota** | Cor de acento (CTAs principais) | `#C77B58` |
| **Bege Claro** | Fundo principal | `#FAF8F3` |
| **Marrom Escuro** | Texto principal | Variação automática |
| **Branco** | Cards e elementos elevados | `#FFFFFF` |

### Como Personalizar as Cores

Se você deseja adaptar as cores para a identidade visual de um cliente específico, edite o arquivo `client/src/index.css` na seção `:root`:

```css
:root {
  /* Paleta Orgânica Terrosa */
  --primary: oklch(0.58 0.08 160); /* Verde sálvia - COR PRINCIPAL */
  --accent: oklch(0.68 0.12 45); /* Terracota - COR DE DESTAQUE */
  --background: oklch(0.98 0.01 85); /* Bege claro - FUNDO */
  /* ... outras cores ... */
}
```

Para converter cores hexadecimais (#RRGGBB) para o formato OKLCH usado no template, utilize ferramentas online como [OKLCH Color Picker](https://oklch.com/).

## Tipografia

O template utiliza três fontes do Google Fonts que trabalham em harmonia:

| Fonte | Uso | Características |
|-------|-----|-----------------|
| **Playfair Display** | Títulos principais (H1, H2, H3) | Elegante, serifada, transmite sofisticação |
| **Outfit** | Subtítulos e labels (H4, H5, H6) | Moderna, sem serifa, legível |
| **Inter** | Texto corrido e corpo | Neutra, alta legibilidade, profissional |

Estas fontes são carregadas automaticamente do Google Fonts e não requerem instalação local.

## Responsividade

O template é **totalmente responsivo**, adaptando-se automaticamente a diferentes tamanhos de tela:

- **Desktop** (1024px+): Layout completo com todas as funcionalidades
- **Tablet** (768px-1023px): Layout ajustado com grid de 2 colunas
- **Mobile** (até 767px): Layout em coluna única, menu simplificado

Não é necessário criar versões separadas para mobile — o mesmo código funciona em todos os dispositivos.

## Funcionalidades Interativas

O template inclui diversas interações que melhoram a experiência do usuário:

### Navegação Suave

Ao clicar nos links do menu, a página rola suavemente até a seção correspondente, sem recarregar a página.

### Botões de Ação

Todos os botões principais estão conectados a ações reais:

- **Botão WhatsApp (cabeçalho)**: Abre conversa direta no WhatsApp
- **"Entre em Contato"**: Rola até a seção de contato
- **"Nossos Serviços"**: Rola até a seção de serviços
- **"Chamar no WhatsApp"**: Abre WhatsApp Web ou aplicativo

### Efeitos Visuais

O template inclui animações sutis que tornam a navegação mais agradável:

- **Hover nos cards**: Elevação com sombra ao passar o mouse
- **Transições suaves**: Mudanças de cor e tamanho com duração de 300-400ms
- **Sombras orgânicas**: Profundidade visual que reforça o design

## Publicação e Hospedagem

Após personalizar o template, você precisa publicá-lo para que fique acessível na internet.

### Opção 1: Hospedagem Manus (Recomendada)

Se você está usando a plataforma Manus, o processo é simples:

1. Clique no botão **"Publish"** no canto superior direito
2. Escolha um domínio (subdomínio gratuito `.manus.space` ou domínio personalizado)
3. Aguarde alguns segundos enquanto o site é publicado
4. Compartilhe o link com seu cliente

### Opção 2: Hospedagem Externa

O template pode ser hospedado em qualquer serviço de hospedagem estática:

- **Netlify** (gratuito, recomendado para iniciantes)
- **Vercel** (gratuito, excelente performance)
- **GitHub Pages** (gratuito, requer conta GitHub)
- **Hospedagem tradicional** (cPanel, FTP)

**Passos gerais:**

1. Execute `npm run build` para gerar os arquivos de produção
2. Faça upload da pasta `dist` para o servidor
3. Configure o domínio conforme instruções do provedor

## Manutenção e Atualizações

Para manter o site sempre atualizado:

### Atualização de Conteúdo

Sempre que o cliente precisar atualizar informações (novo telefone, horário diferente, adicionar serviço):

1. Edite o arquivo `client/src/pages/Home.tsx`
2. Salve as alterações
3. Republique o site

### Backup

Recomendamos manter cópias de segurança do código personalizado:

- Salve uma cópia do arquivo `Home.tsx` editado para cada cliente
- Mantenha as URLs das imagens documentadas
- Use controle de versão (Git) se possível

## Perguntas Frequentes

### Como adicionar mais seções ao site?

Para adicionar novas seções, você precisará editar o arquivo `Home.tsx` e criar novos blocos de código seguindo a estrutura existente. Recomendamos duplicar uma seção similar e modificar o conteúdo.

### Posso mudar a ordem das seções?

Sim! Basta recortar e colar os blocos de código das seções no arquivo `Home.tsx` na ordem desejada. Mantenha a estrutura de abertura e fechamento de tags.

### Como adicionar um formulário de contato?

O template atual não inclui formulário funcional, pois isso requer backend. Recomendamos usar serviços externos como:

- **Google Forms** (gratuito, fácil de integrar)
- **Typeform** (interface moderna)
- **Formspree** (específico para formulários estáticos)

### O site funciona em todos os navegadores?

Sim, o template é compatível com todos os navegadores modernos:

- Chrome/Edge (versão 90+)
- Firefox (versão 88+)
- Safari (versão 14+)
- Opera (versão 76+)

### Como melhorar o SEO do site?

Para otimizar o site para mecanismos de busca:

1. Edite o arquivo `client/index.html` e atualize a tag `<title>`
2. Adicione meta tags de descrição
3. Use textos descritivos e palavras-chave relevantes
4. Certifique-se de que todas as imagens tenham atributos `alt`
5. Registre o site no Google Search Console

### Posso usar este template para múltiplos clientes?

Sim! Este template foi desenvolvido exatamente para esse propósito. Você pode criar quantas cópias personalizadas precisar, cada uma com as informações de um cliente diferente.

## Suporte Técnico

Este template foi desenvolvido com tecnologias modernas e bem documentadas:

- **React 19**: Biblioteca JavaScript para interfaces
- **Tailwind CSS 4**: Framework CSS utilitário
- **Vite**: Ferramenta de build rápida
- **shadcn/ui**: Componentes de interface pré-construídos

Para dúvidas técnicas mais avançadas, consulte a documentação oficial:

- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Vite Documentation](https://vitejs.dev/)

## Licença e Uso Comercial

Este template pode ser usado livremente para fins comerciais. Você tem permissão para:

- Vender sites personalizados baseados neste template
- Modificar o código conforme necessário
- Criar quantas cópias precisar
- Remover ou adicionar funcionalidades

Não é necessário manter créditos ao desenvolvedor original no site final.

---

**Desenvolvido com dedicação para facilitar a presença digital de empresas locais.**
