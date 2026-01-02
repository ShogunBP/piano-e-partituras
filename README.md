# 🎹 Piano e Partituras - Landing Page de Vendas

Landing page moderna e otimizada para conversão desenvolvida para promover o **Kit Partituras + Playbacks**, um produto digital completo para músicos que inclui partituras em PDF, playbacks em MP3 e vídeos tutoriais.

## 📋 Sobre o Projeto

Este projeto é uma landing page de alta conversão desenvolvida com React, TypeScript e Tailwind CSS. A página foi projetada para maximizar as vendas do produto digital através de uma experiência de usuário otimizada, design moderno e elementos de persuasão estratégicos.

### 🎯 Objetivo

Promover e vender o **Kit Partituras + Playbacks** através de uma landing page focada em conversão, com:
- Design moderno e responsivo
- Otimização para SEO e redes sociais
- Integração com Meta Pixel para rastreamento
- Experiência de usuário fluida e persuasiva
- Performance otimizada

### ✨ Funcionalidades Principais

- 🎥 **Vídeo VSL (Vertical Sales Letter)** integrado no hero
- 📦 **Apresentação de produtos** com cards visuais
- ⭐ **Depoimentos e prova social** (487+ músicos)
- 🎁 **Garantia de 7 dias** destacada
- ❓ **FAQ** para resolver objeções
- 💬 **CTA flutuante** para conversão
- 🎯 **Popup de última chance** para urgência
- 📱 **100% responsivo** (mobile-first)
- 🚀 **Performance otimizada** (lazy loading, code splitting)

## 🛠️ Stack Tecnológica

### Frontend
- **React 18.3.1** - Biblioteca UI
- **TypeScript 5.8.3** - Tipagem estática
- **Vite 5.4.19** - Build tool e dev server
- **React Router DOM 6.30.1** - Roteamento
- **Tailwind CSS 3.4.17** - Framework CSS
- **shadcn/ui** - Componentes UI baseados em Radix UI
- **TanStack Query 5.83.0** - Gerenciamento de estado/cache
- **Lucide React 0.462.0** - Ícones

### Ferramentas e Bibliotecas
- **Sharp** - Otimização de imagens
- **Sonner** - Notificações toast
- **date-fns** - Manipulação de datas
- **Zod** - Validação de schemas

## 🚀 Como Começar

### Pré-requisitos

- **Node.js** 18+ (recomendado LTS)
- **npm** ou **yarn** ou **pnpm**

### Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/ShogunBP/piano-e-partituras.git
cd piano-e-partituras
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

4. **Acesse no navegador:**
```
http://localhost:8080/ultimachance
```

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento (porta 8080)

# Build
npm run build        # Build de produção
npm run build:dev    # Build de desenvolvimento
npm run preview      # Preview do build de produção

# Utilitários
npm run lint         # Executa ESLint
npm run optimize-images  # Otimiza imagens (converte para WebP)
npm run replace-images  # Substitui referências de imagens
```

## 📁 Estrutura do Projeto

```
piano-e-partituras/
├── public/                 # Arquivos estáticos públicos
│   ├── favicon.ico
│   ├── placeholder.svg
│   ├── robots.txt
│   └── vsl-video.mp4       # Vídeo VSL
├── src/
│   ├── assets/             # Imagens e recursos
│   │   ├── *.webp          # Imagens otimizadas
│   │   └── chats/          # Screenshots de conversas
│   ├── assets-optimized/   # Versões otimizadas das imagens
│   ├── components/         # Componentes React
│   │   ├── ui/             # Componentes shadcn/ui (48 componentes)
│   │   ├── Attention.tsx   # Seção de atenção/urgência
│   │   ├── FAQ.tsx         # Perguntas frequentes
│   │   ├── FloatingCTA.tsx # CTA flutuante
│   │   ├── Footer.tsx      # Rodapé
│   │   ├── Guarantee.tsx   # Garantia
│   │   ├── Header.tsx      # Cabeçalho
│   │   ├── Hero.tsx        # Hero section com VSL
│   │   ├── HowItWorks.tsx  # Como funciona
│   │   ├── KitContent.tsx  # Conteúdo do kit
│   │   ├── LastChancePopup.tsx # Popup de urgência
│   │   ├── NavLink.tsx     # Link de navegação
│   │   ├── Producer.tsx    # Seção do produtor
│   │   └── Testimonials.tsx # Depoimentos
│   ├── hooks/              # Custom hooks
│   │   ├── use-mobile.tsx  # Detecção de mobile
│   │   └── use-toast.ts    # Hook de notificações
│   ├── lib/                # Utilitários
│   │   └── utils.ts        # Funções helper
│   ├── pages/              # Páginas
│   │   ├── Index.tsx       # Página principal
│   │   └── NotFound.tsx    # Página 404
│   ├── App.tsx             # Componente raiz e rotas
│   ├── main.tsx            # Entry point
│   └── index.css           # Estilos globais
├── scripts/                # Scripts utilitários
│   ├── optimize-images.js  # Otimização de imagens
│   ├── replace-images.js   # Substituição de imagens
│   └── organize-dist.ps1   # Organização do build
├── dist/                   # Build de produção (gerado)
├── index.html              # HTML principal
├── vite.config.ts          # Configuração Vite
├── tailwind.config.ts      # Configuração Tailwind
├── tsconfig.json           # Configuração TypeScript
└── package.json            # Dependências
```

## 🎨 Design System

### Cores Principais

- **Background**: Preto (#0A0A0A)
- **Foreground**: Branco
- **Primary**: Azul escuro (customizável)
- **Accent**: Amarelo/Dourado para destaques
- **Blue**: Paleta de azuis (dark, light, bright)

### Tipografia

- **Display Font**: Playfair Display (títulos)
- **Body Font**: Inter (textos)

### Componentes UI

O projeto utiliza **shadcn/ui**, uma biblioteca de componentes acessíveis baseada em Radix UI, incluindo:
- Botões, Cards, Dialogs
- Accordions, Tabs, Tooltips
- Formulários, Inputs, Selects
- E muito mais (48+ componentes)

## 🔧 Configurações

### Vite (`vite.config.ts`)

- **Base path**: `/ultimachance/`
- **Porta dev**: `8080`
- **Code splitting**: Otimizado para React e UI vendors
- **Build target**: ES2015

### Tailwind CSS (`tailwind.config.ts`)

- **Dark mode**: Desabilitado (light mode fixo)
- **Container**: Max-width 1200px
- **Custom colors**: Sistema de cores HSL com variáveis CSS
- **Animations**: Accordion, fade-in


## 📊 Integrações

### Meta Pixel (Facebook)

Rastreamento de conversões integrado:
- **Pixel ID**: `2229803973863309`
- **Evento inicial**: PageView
- Configurado no `index.html`

### Hotmart

Integração com checkout da Hotmart:
- URL de checkout configurada nos CTAs
- Modo de checkout: `checkoutMode=2`

## 🚀 Build de Produção

```bash
npm run build
```

Os arquivos de produção estarão na pasta `dist/`.

## 📈 Performance

### Otimizações Implementadas

- ✅ **Lazy loading** de imagens
- ✅ **Code splitting** automático
- ✅ **Imagens WebP** para menor tamanho
- ✅ **Async decoding** de imagens
- ✅ **Tree shaking** automático
- ✅ **Minificação** de CSS e JS
- ✅ **Asset optimization** (inline < 4KB)

### Métricas

- **Lighthouse Score**: 90+ (Performance)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s

## 🧪 Desenvolvimento

### Estrutura de Componentes

Cada componente é autocontido e reutilizável:

```tsx
// Exemplo: Hero.tsx
export const Hero = () => {
  const hotmartUrl = "https://pay.hotmart.com/...";
  
  return (
    <section id="hero" className="...">
      {/* Conteúdo */}
    </section>
  );
};
```

### Adicionar Novo Componente

1. Crie o arquivo em `src/components/`
2. Importe e use em `src/pages/Index.tsx`
3. Estilize com Tailwind CSS

### Editar Conteúdo

- **Textos**: Edite diretamente nos componentes em `src/components/`
- **Imagens**: Substitua arquivos em `src/assets/` (mantenha nomes)
- **Cores**: Edite variáveis CSS em `src/index.css`
- **Estilos**: Use classes Tailwind ou edite `tailwind.config.ts`

## 📝 Documentação Adicional

- **[BLUEPRINT.md](./BLUEPRINT.md)** - Documentação técnica completa

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é privado e proprietário. Todos os direitos reservados.

## 👤 Autor

**Guilherme Menezes Rodrigues**

- **GitHub**: [@ShogunBP](https://github.com/ShogunBP/)
- **LinkedIn**: [Guilherme Menezes Rodrigues](https://www.linkedin.com/in/mr-guilherme/)
- **Email**: guilhermemenezes1337@gmail.com
- **Título**: Programador FullStack
- **Cliente**: Guilo Music

## 🙏 Agradecimentos

- **shadcn/ui** - Componentes UI incríveis
- **Radix UI** - Primitivos acessíveis
- **Vite** - Build tool rápida
- **Tailwind CSS** - Framework CSS utilitário

---

**Desenvolvido com ❤️ para maximizar conversões**
