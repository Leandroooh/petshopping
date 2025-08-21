# 🛒 Shopping Cart

Este é um projeto de **carrinho de compras** desenvolvido com **React + TypeScript**, utilizando **Vite** como bundler e estilizado com **TailwindCSS**.  
O objetivo é simular a lógica de um e-commerce simples, com funcionalidades de **adicionar, remover e calcular o total de produtos no carrinho**.

---

## 🚀 Tecnologias utilizadas

- [Vite](https://vitejs.dev/) ⚡  
- [pnpm](https://pnpm.io/) 📦  
- [React](https://reactjs.org/) ⚛️  
- [Biome](https://biomejs.dev/) ✨  
- [TypeScript](https://www.typescriptlang.org/) 🟦
- [ShadCN](https://ui.shadcn.com/) 🛎
- [TailwindCSS](https://tailwindcss.com/) 🎨  
- [React Context API](https://reactjs.org/docs/context.html) 🌐  

---

## 📦 Funcionalidades

✅ Adicionar produtos ao carrinho  
✅ Interface responsiva e moderna  
✅ Persistência simulada via `db.json`  
✅ Cálculo automático do **subtotal** e **total**  
✅ Remover produtos ou diminuir quantidade  

---

## 🧠 Estrutura do projeto

```bash
PetShopping/
├── src/
│   ├── components/   # Componentes reutilizáveis
│   ├── contexts/     # Context API (estado global do carrinho)
│   ├── pages/        # Páginas principais da aplicação
│   ├── styles/       # Estilos globais
│   └── App.tsx       # Componente raiz
├── db.json           # Simulação de banco de dados
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```
---
1. **Clone o repositório**
   ```bash
    git clone https://github.com/Leandroooh/petshopping.git
   ```
2. **Inicie o servidor de Desenvolvimento**
   ```bash
    pnpm run dev
   ```
3. **Inicie o Json-Server ( FakeAPI )**
   ```bash
    json-server db.json
   ```
4. **Acesse o Site através da URL**
   ```bash
    http://localhost:5173
   ```
