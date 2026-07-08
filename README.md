# 📦 Produtos Frontend
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) 
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white) 
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

Frontend em **React** para gerenciamento de **produtos**, construído com **Vite**, **TailwindCSS** e consumo de API via **Axios**.  
Este projeto foi desenvolvido para ser consumido junto com a [API de Produtos](https://github.com/miltonjss/produtos-api) publicada separadamente.

## 📌 Pré-requisitos
- Node.js 18+  
- npm ou yarn instalado  
- API de Produtos rodando localmente ou em servidor remoto  

##  Como rodar
1. **Clonar repositório**
   ```
   git clone https://github.com/miltonjss/produtos-front.git
   ```

2. **Instalar dependências**
 ```
git clone https://github.com/miltonjss/produtos-front.git
   ```
3. **Configurar a URL da API**

No arquivo App.jsx e nos componentes Update.jsx | Delete.jsx | Add.jsx
altere a variável **`const baseUrl`** para apontar para a url da API

4. **Rodar o projeto**
 ```
npm run dev
 ```

## Funcionalidades

- Adicionar produtos
- Listar produtos
- Atualizar produtos
- Apagar produtos

## Tecnologias utilizadas

- React + vite
- TailwindCSS
- Axios

## Observações

O frontend depende da [Api de produtos](https://github.com/miltonjss/produtos-api), certifique-se de que a API esteja rodando antes de iniciar o frontend