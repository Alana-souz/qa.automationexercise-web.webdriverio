# 🧪 Projeto de Automação Web – Automation Exercise

Automação de testes end-to-end desenvolvida com **WebdriverIO** para validar os principais fluxos da aplicação [Automation Exercise](https://automationexercise.com/test_cases).

---

## 📋 **Casos de Teste Automatizados**

| ID | Nome do Caso de Teste | Descrição |
|----|------------------------|------------|
| TC-001 | Registrar um Usuário | Criação e exclusão de conta com verificação de sucesso. |
| TC-009 | Search Product | Busca de produto e validação de resultados. |
| TC-012 | Add Products in Cart | Adiciona produtos ao carrinho e valida preços e totais. |
| TC-013 | Verify Product Quantity in Cart | Verifica a quantidade do produto adicionada no carrinho. |
| TC-017 | Remove Products From Cart | Remove produto do carrinho e valida remoção. |

---

## 🧰 **Tecnologias Utilizadas**

- [Node.js](https://nodejs.org/)
- [WebdriverIO](https://webdriver.io/)
- [Mocha](https://mochajs.org/)
- [Chai](https://www.chaijs.com/)
- [Allure Report](https://allurereport.org/)
- [GitHub Actions](https://github.com/features/actions)

---

## ⚙️ **Configuração do Ambiente**

### 1️⃣ Pré-requisitos

Certifique-se de ter instalado:

- **Node.js** (versão 18 ou superior)  
- **npm** (gerenciador de pacotes do Node)  

---

### 2️⃣ Instalação do Projeto

Clone este repositório:

```bash
git clone https://github.com/seu-usuario/qa.automationexercise-web.webdriverio.git
Acesse o diretório do projeto:

cd qa.automationexercise-web.webdriverio


Instale as dependências:

npm install

▶️ Execução dos Testes
Executar todos os testes
npx wdio run ./wdio.conf.js

Executar em modo headless
npx wdio run ./wdio.conf.js --headless

Executar uma suíte específica
npx wdio run ./wdio.conf.js --suite produtos


(As suítes estão definidas no wdio.conf.js para organizar os testes por módulos.)

📊 Relatórios – Allure Report
Gerar o relatório Allure

Após a execução dos testes, gere o relatório com:

npm run allure:generate

Abrir o relatório Allure
npm run allure:open


Isso abrirá o relatório interativo no navegador padrão, exibindo métricas de execução, capturas de tela e logs detalhados.
🧱 Estrutura do Projeto
📦 qa.automationexercise-web.webdriverio
├── 📁 test
│   ├── 📁 pageobjects      # Mapeamento de elementos e ações das páginas
│   ├── 📁 specs            # Casos de teste organizados por suítes
│   └── 📁 helpers        # Dados e utilitários de apoio
├── 📁 reports              # Relatórios Allure
├── wdio.conf.js            # Configurações principais do WebdriverIO
├── package.json            # Dependências e scripts do projeto
└── README.md               # Documentação do projeto
🧪 Padrões e Boas Práticas Adotadas

✅ Padrão de Projeto Page Object Model (POM)
✅ Estrutura de Teste Triple A (Arrange, Act, Assert)
✅ Testes organizados em suítes funcionais
✅ Execução otimizada em modo headless
✅ Integração contínua via GitHub Actions
✅ Relatórios detalhados com Allure Reports

⚡ Integração Contínua – GitHub Actions
O projeto inclui um pipeline configurado para:
Instalar dependências
Executar testes automatizados
Gerar e publicar relatórios Allure como artefato
Arquivo: .github/workflows/ci.yml

🧩 Scripts Disponíveis
Comando	Descrição
npm test	- Executa todos os testes
npm run test:headless -	Executa testes em modo headless
npm run allure:generate - Gera os relatórios do Allure 
npx allure generate allure-results --clean -o allure-report -  Gerar o relatório atualizado
npm run allure:open - Abre o relatório Allure localmente

## Características Principais do Framework:

1. **Padrão Page Object**: Organização clara dos elementos e métodos
2. **Triple A Pattern**: Todos os testes seguem Arrange-Act-Assert
3. **Headless Execution**: Configuração para execução sem interface
4. **Allure Reporting**: Relatórios detalhados e profissionais
5. **CI/CD Integration**: Pipeline GitHub Actions configurada



👩‍💻 Autor
Alana Reis 