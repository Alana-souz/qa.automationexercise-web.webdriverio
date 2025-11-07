# 🧪 QA Automation Exercise web.webdriverio – Automação Web End-to-End

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![WebdriverIO](https://img.shields.io/badge/WebdriverIO-v9-EA5906?logo=webdriverio&logoColor=white)](https://webdriver.io/)
[![Allure Report](https://img.shields.io/badge/Allure-Report-FF4B2B?logo=allure&logoColor=white)](https://allurereport.org/)
[![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-2088FF?logo=githubactions&logoColor=white)](https://github.com/features/actions)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## 💡 **Visão Geral**

Este projeto implementa **testes automatizados end-to-end** utilizando **WebdriverIO** para validar os principais fluxos do site [Automation Exercise](https://automationexercise.com/test_cases).  
Os testes seguem boas práticas de QA, com **Padrão Page Object Model**, **Triple A Pattern (Arrange, Act, Assert)** e integração contínua via **GitHub Actions**.

---

## 📋 **Casos de Teste Automatizados**

| ID | Nome do Caso de Teste | Descrição |
|----|------------------------|-----------|
| **TC-001** | Registrar um Usuário | Criação e exclusão de conta com verificação de sucesso. |
| **TC-009** | Search Product | Busca de produto e validação de resultados. |
| **TC-012** | Add Products in Cart | Adiciona produtos ao carrinho e valida preços e totais. |
| **TC-013** | Verify Product Quantity in Cart | Verifica a quantidade do produto adicionada no carrinho. |
| **TC-017** | Remove Products From Cart | Remove produto do carrinho e valida remoção. |

---

## 🧰 **Tecnologias Utilizadas**

- **[Node.js](https://nodejs.org/)**
- **[WebdriverIO](https://webdriver.io/)**
- **[npm](https://www.npmjs.com/)**
- **[Allure Report](https://allurereport.org/)**
- **[GitHub Actions](https://github.com/features/actions)**

---

## ⚙️ **Configuração do Ambiente**

### 🔹 Pré-requisitos
- **Node.js** (versão 18 ou superior)  
- **npm** (gerenciador de pacotes do Node.js)

---

### 🔹 Instalação do Projeto ***

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/qa.automationexercise-web.webdriverio.git

# Acesse o diretório
cd qa.automationexercise-web.webdriverio

# Instale as dependências
npm install

###▶️ Execução dos Testes 
Comando	Descrição
npx wdio run ./wdio.conf.js	Executa todos os testes
npx wdio run ./wdio.conf.js --headless	Executa em modo headless
npx wdio run ./wdio.conf.js --suite produtos	Executa uma suíte específica

⚙️ As suítes estão configuradas no arquivo wdio.conf.js para facilitar a organização dos testes por módulos.

📊 Relatórios – Allure Report

Gerar e abrir relatórios interativos:

# Gera o relatório Allure 
npm run allure:generate

# Abre o relatório Allure no navegador
npm run allure:open

O Allure Report exibe métricas, capturas de tela e logs detalhados da execução.

🧱 Estrutura do Projeto

📦 qa.automationexercise-web.webdriverio
├── 📁 test
│   ├── 📁 pageobjects      # Mapeamento de elementos e ações das páginas
│   ├── 📁 specs            # Casos de teste organizados por suítes
│   └── 📁 helpers          # Dados e utilitários de apoio
├── 📁 reports              # Relatórios Allure
├── wdio.conf.js            # Configurações principais do WebdriverIO
├── package.json            # Dependências e scripts do projeto
└── README.md               # Documentação do projeto

###🧪 Padrões e Boas Práticas

✅ Page Object Model (POM) – separação entre lógica e interface
✅ Triple A Pattern – Arrange, Act, Assert
✅ Suítes funcionais bem definidas
✅ Execução otimizada em modo headless
✅ Integração contínua com GitHub Actions
✅ Relatórios Allure com evidências e métricas

###⚡ Integração Contínua – GitHub Actions

Pipeline configurado em .github/workflows/ci.yml para:

Instalar dependências
Executar os testes automatizados
Gerar e publicar relatórios Allure como artefatos

###🧩 Scripts Disponíveis
Comando	Descrição
npm test	Executa todos os testes
npm run test:headless	Executa testes em modo headless
npm run allure:generate	Gera o relatório Allure
npx allure generate allure-results --clean -o allure-report	Atualiza o relatório manualmente
npm run allure:open	Abre o relatório localmente

🌟 Características Principais

🧱 Padrão Page Object – estrutura modular e reutilizável
🔄 Triple A Pattern – clareza na escrita dos testes
🧭 Execução Headless – ideal para CI/CD
📈 Relatórios Allure – visuais e detalhados
⚙️ Pipeline GitHub Actions – automação completa de build e testes

👩‍💻 Autora

Alana Reis
💼 QA Engineer | Testes Automatizados Web
📌 Desenvolvido como parte de um desafio técnico de QA
