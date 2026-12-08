# 🐾 Adopet - Testes automatizados com Cypress

Projeto de estudos com testes automatizados da aplicação Adopet, usando Cypress.

## 🚀 Tecnologias

- JavaScript
- Cypress 13.6.4
- Node.js

## ✅ Cenários de teste

| Arquivo | Cenário |
|---|---|
| `api-mensagens.cy.js` | Consulta uma mensagem na API e valida status 200, corpo não vazio e a propriedade `msg` |
| `Login-correto.cy.js` | Login com dados válidos |
| `login-incorreto.cy.js` | Login com dados inválidos |
| `cadastro-incorreto.cy.js` | Cadastro com dados inválidos |
| `cadastro-massa.cy.js` | Cadastro de vários usuários (massa de dados) |

## 📋 Pré-requisitos

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)

## 🔧 Instalação

```bash
git clone https://github.com/gabrielmoreirarevoredo2222-prog/Adopet.git
cd Adopet
npm install
```

## 🔑 Configuração

Crie o arquivo `cypress.env.json` na raiz do projeto:

```json
{
  "authorization": "Bearer SEU_TOKEN_AQUI"
}
```

Esse arquivo guarda dados sensíveis e não deve ser enviado ao GitHub.

## ▶️ Como executar

Com a interface do Cypress:

```bash
npx cypress open
```

Pelo terminal:

```bash
npx cypress run
```

## 👨‍💻 Autor

**Gabriel Moreira Revoredo**

[GitHub](https://github.com/gabrielmoreirarevoredo2222-prog)
