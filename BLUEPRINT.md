# Blueprint - Landing Page Piano e Partituras

## 📐 Visão Geral da Arquitetura

Este documento descreve a arquitetura completa, estrutura de componentes, fluxo de dados e decisões técnicas da landing page de vendas para o Kit Partituras + Playbacks.

**Status do Documento:** ✅ **100% Atualizado para Produção**

Este blueprint está completamente revisado e pronto para uso por IAs e desenvolvedores. Contém todas as informações técnicas necessárias para entender, manter e estender o sistema.

**Autor do Projeto:** Guilherme Menezes Rodrigues  
**GitHub**: [@ShogunBP](https://github.com/ShogunBP/)  
**LinkedIn**: [Guilherme Menezes Rodrigues](https://www.linkedin.com/in/mr-guilherme/)  
**Email**: guilhermemenezes1337@gmail.com  
**Título**: Programador FullStack  
**Cliente:** Guilo Music  
**Última Revisão:** Janeiro 2025

---

## 🏗️ Arquitetura do Sistema

### Stack Tecnológica

**Frontend:**
- React 18.3.1 + TypeScript 5.8.3
- Vite 5.4.19 (build tool)
- React Router DOM 6.30.1 (routing)
- Tailwind CSS 3.4.17 (styling)
- shadcn/ui (Radix UI components - 48+ componentes)
- TanStack Query 5.83.0 (state management)
- Lucide React 0.462.0 (icons)

**Ferramentas:**
- Sharp 0.33.5 (otimização de imagens)
- Sonner 1.7.4 (toast notifications)
- date-fns 3.6.0 (manipulação de datas)
- Zod 3.25.76 (validação de schemas)

### Estrutura de Diretórios

```
Piano e Partituras/
├── public/                 # Arquivos estáticos públicos
│   ├── favicon.ico
│   ├── placeholder.svg
│   ├── robots.txt
│   └── vsl-video.mp4       # Vídeo VSL (opcional)
├── src/
│   ├── assets/            # Imagens e recursos do projeto
│   │   ├── *.webp         # Imagens otimizadas (WebP)
│   │   └── chats/         # Screenshots de conversas (32 imagens)
│   ├── assets-optimized/  # Versões otimizadas das imagens
│   ├── components/        # Componentes React
│   │   ├── ui/            # Componentes shadcn/ui (48 componentes)
│   │   ├── Attention.tsx  # Seção de atenção/urgência
│   │   ├── FAQ.tsx        # Perguntas frequentes (Accordion)
│   │   ├── FloatingCTA.tsx # CTA flutuante fixo
│   │   ├── Footer.tsx     # Rodapé com redes sociais
│   │   ├── Guarantee.tsx  # Seção de garantia
│   │   ├── Header.tsx     # Cabeçalho fixo com navegação
│   │   ├── Hero.tsx       # Hero section com VSL
│   │   ├── HowItWorks.tsx # Como funciona o produto
│   │   ├── KitContent.tsx # Cards de produtos do kit
│   │   ├── LastChancePopup.tsx # Popup modal de urgência
│   │   ├── NavLink.tsx    # Componente de link de navegação
│   │   ├── Producer.tsx   # Seção do produtor/autor
│   │   └── Testimonials.tsx # Depoimentos de clientes
│   ├── hooks/             # Custom hooks
│   │   ├── use-mobile.tsx # Hook para detectar mobile
│   │   └── use-toast.ts   # Hook para notificações toast
│   ├── lib/               # Utilitários
│   │   └── utils.ts       # Funções helper (cn, etc)
│   ├── pages/             # Páginas da aplicação
│   │   ├── Index.tsx      # Página principal (landing page)
│   │   └── NotFound.tsx   # 404 page
│   ├── App.tsx            # Componente raiz e rotas
│   ├── main.tsx           # Entry point
│   ├── index.css          # Estilos globais e design system
│   └── vite-env.d.ts      # TypeScript definitions
├── scripts/               # Scripts utilitários
│   ├── optimize-images.js # Otimização de imagens para WebP
│   ├── replace-images.js  # Substituição de referências de imagens
│   └── organize-dist.ps1  # Organização do build (PowerShell)
├── dist/                  # Build de produção (gerado)
├── index.html             # HTML principal (Meta Pixel, Open Graph)
├── vite.config.ts         # Configuração Vite
├── tailwind.config.ts     # Configuração Tailwind
├── tsconfig.json          # Configuração TypeScript
└── package.json           # Dependências e scripts
```

---

## 🔄 Fluxo de Dados e Rotas

### Sistema de Rotas

```typescript
Routes:
├── / (Redirect)
│   └── Redireciona para /ultimachance
│
├── /ultimachance (Index)
│   └── Componente: Index.tsx
│       ├── Header (fixo)
│       ├── Hero (VSL + CTA)
│       ├── KitContent (cards de produtos)
│       ├── Testimonials (depoimentos)
│       ├── Producer (sobre o produtor)
│       ├── HowItWorks (como funciona)
│       ├── Guarantee (garantia)
│       ├── Attention (urgência)
│       ├── FAQ (perguntas frequentes)
│       ├── Footer
│       ├── FloatingCTA (fixo)
│       └── LastChancePopup (modal)
│
└── * (NotFound)
    └── Componente: NotFound.tsx
```

### Fluxo de Navegação

```
Usuário acessa /ultimachance
  ↓
Vê Header fixo com logo e navegação
  ↓
Hero section com VSL e CTA principal
  ↓
Scroll para ver conteúdo do kit
  ↓
Depoimentos e prova social
  ↓
Informações do produtor
  ↓
Como funciona o produto
  ↓
Garantia e urgência
  ↓
FAQ para resolver objeções
  ↓
CTA flutuante sempre visível
  ↓
Popup de última chance (após tempo ou scroll)
```

---

## 🧩 Componentes Principais

### 1. App.tsx (Root Component)

**Responsabilidades:**
- Configurar providers globais (QueryClient, TooltipProvider)
- Definir rotas da aplicação
- Renderizar Toasters para notificações
- Configurar base path `/ultimachance`

**Estrutura:**
```typescript
QueryClientProvider
  └── TooltipProvider
      └── Toaster + Sonner
          └── BrowserRouter (basename="/ultimachance")
              └── Routes
                  ├── Route "/" → Redirect "/ultimachance"
                  ├── Route "/ultimachance" → Index
                  └── Route "*" → NotFound
```

### 2. Index.tsx (Landing Page)

**Componentes:**
- `Header`: Cabeçalho fixo com navegação
- `Hero`: Hero section com VSL e CTA
- `KitContent`: Cards de produtos
- `Testimonials`: Depoimentos
- `Producer`: Seção do produtor
- `HowItWorks`: Como funciona
- `Guarantee`: Garantia
- `Attention`: Urgência
- `FAQ`: Perguntas frequentes
- `Footer`: Rodapé
- `FloatingCTA`: CTA flutuante
- `LastChancePopup`: Popup modal

**Layout:**
- Single Page Application (SPA)
- Scroll suave entre seções
- Animações de fade-in

### 3. Header.tsx

**Funcionalidades:**
- Header fixo no topo (`fixed top-0`)
- Efeito glassmorphism (backdrop blur)
- Mudança de sombra ao scroll
- Menu mobile com hambúrguer
- Navegação suave para seções
- Logo clicável (volta ao topo)
- Botão CTA destacado
- Link WhatsApp para suporte

**Estado:**
- `isScrolled`: Controla sombra ao scroll
- `isMobileMenuOpen`: Controla menu mobile

**Navegação:**
- Links para seções: Conteúdo, Depoimentos, FAQ
- Botão CTA: "Adquirir Agora"
- Link WhatsApp: Suporte

### 4. Hero.tsx

**Estrutura:**
- Grid 2 colunas (mobile: 1 coluna)
- **Esquerda**: Vídeo VSL (iframe Pandavideo)
- **Direita**: Conteúdo de vendas

**Conteúdo:**
- Título: "Última chance"
- 5 estrelas (avaliação)
- Prova social: "+487 músicos no Brasil e no mundo usam e aprovam"
- Trust badges: Acesso imediato, Pagamento Hotmart, 7 dias de garantia
- CTA principal: "Adquirir Agora por R$ 94,00 ou 12x de R$ 9,72"

**Vídeo VSL:**
- Aspect ratio: 9/16 (vertical, estilo Reels)
- Player: Pandavideo (iframe)
- Lazy loading
- Border radius e sombra customizados

**Integração:**
- URL Hotmart: `https://pay.hotmart.com/T102809305Q?checkoutMode=2`

### 5. KitContent.tsx

**Estrutura:**
- Grid responsivo de cards de produtos
- Cada card representa um produto do kit

**Produtos:**
1. **Kit Playbacks** (PDF + MP3)
2. **Book Vídeo Partituras** (PDF + MP4)
3. **Coletânea Gospel** (PDF + MP3)
4. **Especial Natal** (PDF + MP3)
5. **Especial Noiva** (PDF + MP3)
6. **Atualizações 2026** (PDF + MP3)

**Cards:**
- Badges de formato (PDF, MP3, MP4)
- Imagem do produto
- Título e descrição
- Lista de benefícios (checkmarks)
- CTA individual

**Design:**
- Cards com hover effect (lift)
- Bordas e cores customizadas
- Background preto para destaque

### 6. Testimonials.tsx

**Funcionalidades:**
- Carrossel de depoimentos
- Screenshots de conversas do WhatsApp
- Navegação com setas
- Autoplay configurável
- Indicadores de posição

**Dados:**
- Imagens em `src/assets/chats/` (32 imagens)
- Formato: PNG e WebP
- Lazy loading

### 7. Producer.tsx

**Conteúdo:**
- Foto do produtor
- Nome e credenciais
- Descrição/sobre
- Prova social adicional

### 8. HowItWorks.tsx

**Estrutura:**
- Passos numerados
- Ícones ilustrativos
- Descrição de cada passo

**Fluxo:**
1. Adquirir o produto
2. Receber acesso
3. Baixar materiais
4. Começar a usar

### 9. Guarantee.tsx

**Conteúdo:**
- Garantia de 7 dias
- Ícone de selo/garantia
- Texto explicativo
- Destaque visual

### 10. Attention.tsx

**Funcionalidades:**
- Seção de urgência
- Contador regressivo (opcional)
- Texto de escassez
- CTA destacado

### 11. FAQ.tsx

**Estrutura:**
- Accordion (shadcn/ui)
- Perguntas e respostas
- Múltiplas perguntas expansíveis

**Conteúdo:**
- Perguntas sobre o produto
- Dúvidas sobre pagamento
- Questões sobre acesso
- Garantia e suporte

### 12. Footer.tsx

**Conteúdo:**
- Links de navegação
- Redes sociais
- Informações de contato
- Copyright

### 13. FloatingCTA.tsx

**Funcionalidades:**
- CTA fixo na parte inferior
- Sempre visível durante scroll
- Botão destacado
- Link para checkout Hotmart
- Responsivo (mobile/desktop)

**Posicionamento:**
- `fixed bottom-0`
- Z-index alto
- Padding responsivo

### 14. LastChancePopup.tsx

**Funcionalidades:**
- Modal popup (Dialog shadcn/ui)
- Aparece após tempo ou scroll
- Fecha com X ou clique fora
- Conteúdo de urgência
- CTA destacado

**Lógica:**
- Timer ou scroll trigger
- Estado para controlar exibição
- Animações de entrada/saída

---

## 🎨 Design System

### Cores (HSL)

```css
--background: 0 0% 100%           /* Branco */
--foreground: 0 0% 4%             /* Preto quase */
--primary: 210 100% 31%           /* Azul escuro */
--primary-foreground: 0 0% 100%   /* Branco */
--secondary: 210 40% 98%           /* Azul muito claro */
--accent: 211 100% 50%             /* Azul brilhante */
--blue: 210 100% 31%               /* Azul */
--blue-dark: 211 100% 20%          /* Azul escuro */
--blue-light: 210 40% 96%          /* Azul claro */
--blue-bright: 211 100% 50%         /* Azul brilhante */
--muted: 210 40% 96%                /* Cinza azulado */
--border: 210 20% 93%               /* Borda cinza */
```

### Tipografia

**Fontes:**
1. **Playfair Display** (Google Fonts)
   - Uso: Títulos, elementos destacados
   - Classes: `font-display`

2. **Inter** (Google Fonts)
   - Uso: Textos, navegação, botões
   - Classes: `font-body`

**Hierarquia:**
- H1: 3xl-5xl (30px-48px)
- H2: 2xl-4xl (24px-36px)
- Body: base (16px)
- Small: sm (14px)

### Espaçamento

- Container max-width: 1200px (2xl)
- Padding padrão: 1.5rem (mobile) → 2rem (sm) → 3rem (lg)
- Gaps: 4px, 8px, 16px, 24px, 32px

### Animações

```css
fade-in: {
  from: { opacity: 0, translateY(10px) }
  to: { opacity: 1, translateY(0) }
}

hover-lift: {
  hover: scale(1.02)
}

smooth-transition: {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
}
```

### Efeitos Visuais

1. **Glass Effect:**
   - Backdrop blur
   - Gradiente azul
   - Sombra glass

2. **Cards:**
   - Hover lift (scale 1.02)
   - Sombras elegantes
   - Bordas customizadas

3. **Botões:**
   - Efeito 3D
   - Gradientes
   - Hover states

---

## 📦 Dependências Principais

### Core
- `react` + `react-dom`: Framework UI
- `react-router-dom`: Roteamento
- `typescript`: Tipagem estática

### UI & Styling
- `tailwindcss`: Framework CSS
- `@radix-ui/*`: Componentes acessíveis (40+ pacotes)
- `lucide-react`: Ícones
- `tailwindcss-animate`: Animações Tailwind
- `class-variance-authority`: Variantes de componentes
- `clsx` + `tailwind-merge`: Utilitários de classes

### State & Data
- `@tanstack/react-query`: Gerenciamento de estado/cache
- `react-hook-form`: Formulários
- `zod`: Validação de schemas

### Utilitários
- `date-fns`: Manipulação de datas
- `sonner`: Toast notifications
- `sharp`: Otimização de imagens

---

## ⚙️ Configurações

### Vite (vite.config.ts)

```typescript
{
  base: "/ultimachance/",
  server: {
    host: "::",
    port: 8080
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": "./src"
    }
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['@radix-ui/...']
        }
      }
    },
    chunkSizeWarningLimit: 1000,
    sourcemap: false,
    cssCodeSplit: true,
    minify: 'esbuild',
    target: 'es2015',
    assetsInlineLimit: 4096
  }
}
```

### Tailwind (tailwind.config.ts)

**Features:**
- Dark mode: desabilitado (light mode fixo)
- Container: max-width 1200px
- Fonts: Playfair Display, Inter
- Cores: Sistema HSL com variáveis CSS
- Border radius: Variável --radius
- Animações: accordion-down/up, fade-in
- Shadows: elegant, blue, glass

### TypeScript

**Configs:**
- `tsconfig.json`: Configuração base
- `tsconfig.app.json`: Config para app
- `tsconfig.node.json`: Config para Node
- Path alias: `@/*` → `./src/*`


---

## 🔐 Segurança e Performance

### Otimizações

1. **Imagens:**
   - Lazy loading (`loading="lazy"`)
   - Async decoding (`decoding="async"`)
   - WebP format (menor tamanho)
   - Object-fit otimizado

2. **Vídeo:**
   - Lazy loading do iframe
   - Aspect ratio preservado
   - Tratamento de erros

3. **Code Splitting:**
   - Manual chunks (React, UI vendors)
   - Vite code splitting automático
   - Tree shaking

4. **CSS:**
   - Tailwind purging automático
   - CSS minificado em produção
   - CSS code split

### Acessibilidade

- Componentes Radix UI (ARIA compliant)
- Labels e aria-labels em links/botões
- Navegação por teclado
- Contraste de cores adequado
- Semantic HTML

---

## 🚀 Scripts e Build

### Scripts NPM

```json
{
  "dev": "vite",                    // Dev server (porta 8080)
  "build": "vite build",            // Build produção
  "build:dev": "vite build --mode development",  // Build dev
  "preview": "vite preview",        // Preview build
  "lint": "eslint .",               // Linter
  "optimize-images": "node scripts/optimize-images.js",
  "replace-images": "node scripts/replace-images.js"
}
```

### Processo de Build

1. **Desenvolvimento:**
   - Vite dev server com HMR
   - Source maps habilitados
   - Hot reload automático

2. **Produção:**
   - Minificação automática
   - Tree shaking
   - Asset optimization
   - Code splitting
   - Output: `dist/`

---

## 📊 Integrações

### Meta Pixel (Facebook)

**Localização:** `index.html`

**Configuração:**
- Pixel ID: `2229803973863309`
- Evento inicial: `PageView`
- Script no `<head>`
- Noscript fallback no `<body>`

**Uso:**
- Rastreamento de visualizações
- Conversões (configurável)
- Remarketing

### Hotmart

**Integração:**
- URL de checkout: `https://pay.hotmart.com/T102809305Q?checkoutMode=2`
- Modo: Checkout direto (mode 2)
- CTAs apontam para esta URL

**Parâmetros:**
- `checkoutMode=2`: Checkout direto

### Pandavideo

**Vídeo VSL:**
- Player: Pandavideo
- Video ID: `180a5ed1-a670-4bda-9165-6cd8359a5905`
- Embed via iframe
- Aspect ratio: 9/16 (vertical)

---

## 📈 Estrutura de Dados

### Componentes de Estado

**Header:**
```typescript
{
  isScrolled: boolean
  isMobileMenuOpen: boolean
}
```

**LastChancePopup:**
```typescript
{
  isOpen: boolean
  hasShown: boolean
}
```

### URLs e Configurações

**Hotmart:**
```typescript
const hotmartUrl = "https://pay.hotmart.com/T102809305Q?checkoutMode=2";
```

**WhatsApp:**
```typescript
const whatsappUrl = "https://api.whatsapp.com/send/?phone=5511985095005&text=...";
```

---

## 🔄 Fluxos de Interação

### 1. Acesso Inicial

```
Usuário acessa /ultimachance
  ↓
Header fixo aparece
  ↓
Hero section com VSL carrega
  ↓
Usuário vê CTA principal
  ↓
Scroll ou clica no CTA
```

### 2. Navegação

```
Usuário clica em link do header
  ↓
Scroll suave para seção
  ↓
Menu mobile fecha (se aberto)
  ↓
Seção aparece com fade-in
```

### 3. Conversão

```
Usuário clica em qualquer CTA
  ↓
Abre checkout Hotmart (nova aba)
  ↓
Usuário completa compra
  ↓
Meta Pixel rastreia conversão (se configurado)
```

### 4. Popup de Urgência

```
Usuário scrolla X% da página
  OU
Passa Y segundos na página
  ↓
Popup aparece com animação
  ↓
Usuário pode fechar ou clicar no CTA
  ↓
Estado salvo (não aparece novamente)
```

---

## 🎯 Decisões de Design

### 1. Paleta de Cores
- **Azul como primary**: Profissional, confiável
- **Branco como base**: Limpo, moderno
- **Azul brilhante como accent**: Destaque, energia

### 2. Tipografia
- **Playfair Display**: Elegância nos títulos
- **Inter**: Legibilidade em textos longos

### 3. Layout
- **Single Page**: Tudo em uma página, scroll suave
- **Header fixo**: Navegação sempre acessível
- **CTA flutuante**: Conversão sempre disponível

### 4. Animações
- **Fade-in suave**: Transições elegantes
- **Hover effects**: Feedback visual imediato
- **Smooth scroll**: Navegação fluida

---

## 🔮 Melhorias Futuras Sugeridas

### Funcionalidades
1. **A/B Testing:**
   - Testar diferentes CTAs
   - Variações de copy
   - Posicionamento de elementos

2. **Analytics Avançado:**
   - Heatmaps
   - Scroll depth
   - Click tracking

3. **Personalização:**
   - Diferentes ofertas por origem
   - UTM parameters
   - Geolocalização

### Performance
1. **Otimização de Imagens:**
   - Responsive images (srcset)
   - Lazy loading mais agressivo
   - Preload de imagens críticas

2. **PWA:**
   - Service worker
   - Offline support
   - Install prompt

3. **SEO:**
   - Structured data
   - Sitemap.xml
   - Robots.txt otimizado

### UX
1. **Loading States:**
   - Skeleton loaders
   - Progress indicators

2. **Animações:**
   - Page transitions
   - Micro-interactions

3. **Acessibilidade:**
   - Screen reader improvements
   - Keyboard navigation melhorada

---

## 📝 Notas Técnicas

### Assets
- **Imagens**: WebP format (otimizado)
- **Vídeo**: Hosted no Pandavideo
- **Ícones**: Lucide React (SVG)

### Compatibilidade
- Navegadores modernos (Chrome, Firefox, Safari, Edge)
- Mobile-first design
- Touch-friendly interactions

### Acessibilidade
- WCAG 2.1 AA compliant (via Radix UI)
- Keyboard navigation
- Screen reader friendly

---

## 🐛 Troubleshooting

### Vídeo não carrega
- Verificar ID do vídeo no Pandavideo
- Verificar conexão com internet
- Verificar CORS do iframe

### Imagens não carregam
- Verificar paths de import
- Verificar se arquivos existem em `src/assets/`
- Verificar formato WebP

### Rotas não funcionam
- Verificar base path no `vite.config.ts`
- Verificar `BrowserRouter` basename

### Build falha
- Verificar Node.js version (20+)
- Limpar `node_modules` e reinstalar
- Verificar erros no console

---

## 📚 Referências

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [React Router](https://reactrouter.com)
- [Radix UI](https://www.radix-ui.com)

---

## 📄 Documentação Adicional

- **[README.md](./README.md)** - Guia de instalação e uso

---

**Última atualização:** Janeiro 2025  
**Versão:** 1.0.0  
**Autor do Projeto:** Guilherme Menezes Rodrigues  
**GitHub**: [@ShogunBP](https://github.com/ShogunBP/)  
**LinkedIn**: [Guilherme Menezes Rodrigues](https://www.linkedin.com/in/mr-guilherme/)  
**Email**: guilhermemenezes1337@gmail.com  
**Título**: Programador FullStack  
**Cliente:** Guilo Music  
**Status:** ✅ 100% Revisado e Atualizado para Produção
