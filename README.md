# 🍔 The Monkeys Burger

<div align="center">

![The Monkeys Burger](public/graphics/tmb-logo-horizontal.svg)

**Street food premium em São Paulo, Brasil**

[![Website Status](https://img.shields.io/website?url=https%3A%2F%2Fthemonkeysburger.com.br&up_message=online&up_color=green&down_message=offline&down_color=red&style=for-the-badge)](https://themonkeysburger.com.br)
[![License](https://img.shields.io/badge/license-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=for-the-badge)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/Code%20of%20Conduct-✓-green.svg?style=for-the-badge)](CODE_OF_CONDUCT.md)
[![100% Halal](https://img.shields.io/badge/100%25-Halal%20Certified-green?style=for-the-badge)](https://themonkeysburger.com.br)
[![LGPD](https://img.shields.io/badge/LGPD-Conforme-blue?style=for-the-badge)](https://themonkeysburger.com.br/privacidade)

[🌐 Site](https://themonkeysburger.com.br) • [📱 Instagram](https://www.instagram.com/themonkeysburger) • [📞 Contato](https://themonkeysburger.com.br#contact)

</div>

---

## 📖 About

The Monkeys Burger é uma hamburgueria urbana e food truck com foco em blend artesanal, frango crocante e street food premium em São Paulo, Brasil. Este repositório contém o código-fonte do site institucional.

### 🎯 Key Features

- **🍔 Interactive Menu** - Browse our complete menu with high-quality food photography
- **📍 Onde estamos** — Ponto em Pinheiros, São Paulo (sexta e sábado)
- **📱 Mobile-First Design** - Fully responsive across all devices
- **⚡ Lightning Fast** - Built with Next.js 16 and optimized for performance
- **🔍 SEO Optimized** - Comprehensive metadata and structured data for search engines
- **🌐 Idioma** — Interface em português brasileiro (pt-BR)
- **♿ Accessible** - WCAG compliant for inclusive user experience
- **🔒 Privacidade** — Alinhamento com a LGPD (Política de privacidade no site)
- **🥩 100% Halal** - All products are Halal certified

---

## 🚀 Live Website

**Production:** [https://themonkeysburger.com.br](https://themonkeysburger.com.br)

### Status Monitors

- ✅ **Website:** Online
- ✅ **API Endpoints:** Operational
- ✅ **CDN:** Active
- ✅ **SSL Certificate:** Valid
- ✅ **Performance Score:** 95+/100

---

## 🛠️ Technology Stack

### Core Framework
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI component library
- **[TypeScript 5](https://www.typescriptlang.org/)** - Type-safe development

### Styling & Design
- **[Tailwind CSS 4.1](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Iconoir React](https://iconoir.com/)** - Icon library
- **Custom Animations** - Smooth transitions and hover effects

### Development Tools
- **[pnpm](https://pnpm.io/)** - Fast, disk space efficient package manager
- **[ESLint](https://eslint.org/)** - Code linting
- **[Prettier](https://prettier.io/)** - Code formatting

### Deployment & Hosting
- **[Vercel](https://vercel.com/)** - Edge deployment platform
- **[GitHub](https://github.com/)** - Version control and CI/CD

---

## 📦 Installation

### Prerequisites

- Node.js 18+ or 20+
- pnpm (recommended) or npm
- Git

### Quick Start

\`\`\`bash
# Clone the repository
git clone https://github.com/mjmirza/foodie-wagon.git

# Navigate to project directory
cd foodie-wagon

# Install dependencies
pnpm install

# Run development server
pnpm dev

# Open http://localhost:3000 in your browser
\`\`\`

### Available Scripts

\`\`\`bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run ESLint
\`\`\`

---

## 📂 Project Structure

\`\`\`
foodie-wagon/
├── app/                      # Next.js App Router pages
│   ├── page.tsx             # Homepage
│   ├── layout.tsx           # Root layout with metadata
│   ├── globals.css          # Global styles and animations
│   ├── institucional/       # Página institucional
│   ├── privacidade/         # Política de privacidade (LGPD)
│   ├── termos/              # Termos de uso
├── components/              # React components
│   ├── header.tsx           # Navigation header
│   ├── hero.tsx             # Hero section with CTAs
│   ├── menu-section.tsx     # Menu display
│   ├── menu-category.tsx    # Menu item cards
│   ├── location-section.tsx # Location and hours
│   ├── contact-section.tsx  # Contact information
│   ├── footer.tsx           # Footer with legal links
│   ├── sticky-cta.tsx       # Sticky call-to-action bar
│   └── ui/                  # Reusable UI components
├── public/                  # Static assets
│   ├── graphics/            # SVG logos and icons
│   ├── burgers/             # Product images
│   ├── Appetizers/          # Appetizer images
│   ├── Fried-Chicken/       # Chicken product images
│   ├── robots.txt           # Search engine directives
│   ├── sitemap.xml          # XML sitemap
│   └── site.webmanifest     # PWA manifest
├── siterefs/                # Reference materials (not deployed)
├── LICENSE                  # MIT License
├── CONTRIBUTING.md          # Contribution guidelines
├── CODE_OF_CONDUCT.md       # Community guidelines
└── README.md               # This file
\`\`\`

---

## 🎨 Design System

### Color Palette

- **Primary (Golden Yellow):** `#FBB017` - Menu headers, CTAs, branding
- **Background (Dark):** `oklch(0.12 0.005 250)` - Main background
- **Foreground (White):** `oklch(0.95 0.01 90)` - Text color
- **Accent (Orange):** `oklch(0.65 0.2 30)` - Highlights and CTAs

### Typography

- **Headings:** Oswald (Bold, Black weights)
- **Body Text:** Oswald (Regular, Medium weights)
- **Monospace:** Geist Mono

### Responsive Breakpoints

\`\`\`css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
\`\`\`

---

## 🌟 Key Features Breakdown

### 1. Menu System
- Abas de categorias (carne, frango, vegetariano, bebidas)
- Fotos de produtos com animações leves
- Indicador de picância
- Preços em Real (BRL)
- Selo Halal nos itens aplicáveis

### 2. Location & Hours
- Link para Google Maps no bloco de localização
- Horários: sextas e sábados (exemplo no código — ajuste em `lib/site-config.ts`)
- Endereço de exemplo em Pinheiros, São Paulo
- Texto para eventos e catering

### 3. Contact Options
- Clique para ligar: veja `lib/site-config.ts`
- E-mail comercial de exemplo
- Instagram: [@themonkeysburger](https://www.instagram.com/themonkeysburger)
- Barra fixa inferior (sticky CTA)

### 4. Legal Compliance
- **Institucional** — dados da empresa (substitua CNPJ/endereço reais)
- **Privacidade** — base LGPD
- **Termos** — condições gerais

### 5. SEO Optimization
- Meta tags e Open Graph em pt-BR
- JSON-LD (Restaurant, Menu)
- `sitemap.xml` e `robots.txt` apontando para o domínio configurado

---

## 📱 Responsive Design

The website is fully responsive and optimized for:

- 📱 **Mobile** (320px - 767px) - Stacked layout, touch-friendly buttons
- 📱 **Tablet** (768px - 1023px) - 2-column grids, optimized spacing
- 💻 **Desktop** (1024px+) - 3-column layouts, hover effects

---

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast ratios meet WCAG AA standards
- Alt text on all images
- Focus indicators on form fields

---

## 🔒 Security & Privacy

- HTTPS/SSL encryption
- GDPR-compliant data handling
- No third-party tracking without consent
- Secure contact forms
- Privacy policy and cookie notifications
- EU data protection standards

---

## 📊 Performance

### Lighthouse Scores (Target)

- **Performance:** 95+
- **Accessibility:** 100
- **Best Practices:** 100
- **SEO:** 100

### Optimizations

- Next.js Image optimization
- Static site generation (SSG)
- Code splitting and lazy loading
- Minified CSS and JavaScript
- Optimized font loading
- Compressed images (WebP/AVIF)

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### How to Contribute

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Areas We Need Help

- 🐛 Bug fixes and testing
- 🌐 Translation improvements
- ♿ Accessibility enhancements
- ⚡ Performance optimizations
- 📱 Mobile UX improvements
- 🎨 UI/UX design suggestions

---

## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

### Important Note

While the code is open source, the following are proprietary:
- The Monkeys Burger brand name and logos
- Food photography and product images
- Halal certification logos
- Menu content and pricing
- Dados cadastrais reais da operação (CNPJ, contratos, etc.)

---

## 👥 Equipe / operação

**The Monkeys Burger LTDA** (dados de exemplo no repositório — substitua antes do go-live.)

- **Contato:** conforme `lib/site-config.ts`
- **Cidade:** São Paulo, SP, Brasil

---

## 📞 Contato

### Negócios e eventos
- Ajuste e-mail, telefone e redes em `lib/site-config.ts`.

### Redes
- 📱 Instagram: [@themonkeysburger](https://www.instagram.com/themonkeysburger)

### Visite-nos
📍 **Sextas e sábados (exemplo)** — horários e endereço em `lib/site-config.ts`.

---

## 🙏 Agradecimentos

- Next.js e Vercel
- Ícones Iconoir
- Tipografia Oswald / Playfair

---

## 📝 Changelog

### v2.0.0 (maio de 2026)
- 🇧🇷 Localização Brasil: pt-BR, BRL, novo branding The Monkeys Burger
- Novas rotas legais: `/termos`, `/privacidade`, `/institucional`
- Redirecionamentos das URLs antigas em alemão

---

<div align="center">

**[⬆ Voltar ao topo](#-the-monkeys-burger)**

Site **The Monkeys Burger** — street food em São Paulo.

© 2026 The Monkeys Burger LTDA. Todos os direitos reservados.

</div>
