# Zé Delivery — API de Parceiros

API REST para gerenciamento de parceiros com dados geoespaciais.

## Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org) v18 ou superior

### Passos

**1. Instalar dependências** (apenas na primeira vez)

```bash
npm install
```

**2. Abrir o terminal na pasta correta**

> ⚠️ O terminal precisa estar na pasta do projeto, não em outra pasta do sistema.

- **Opção A (mais fácil):** Abra o File Explorer, navegue até a pasta `banco_de_dados`, clique com o botão direito em um espaço vazio e escolha **"Abrir no Terminal"** ou **"Abrir janela do PowerShell aqui"**.

- **Opção B (pelo terminal):** Digite o comando abaixo antes de qualquer coisa:

```bash
cd C:\Users\eduru\Desktop\banco_de_dados
```

**3. Iniciar o servidor**

```bash
node server.js
```

Você verá a mensagem:
```
✅ Servidor rodando em http://localhost:3000
   Pressione Ctrl+C para parar.
```

**4. Acessar a interface**

Abra o navegador em: **http://localhost:3000**

### ⚠️ Observações importantes

| Situação | O que fazer |
|---|---|
| Primeira vez | Rodar `npm install` antes |
| Parar o servidor | Pressionar `Ctrl + C` no terminal |
| O terminal fechou | Rodar `node server.js` novamente |
| A página não abre | Verificar se o terminal ainda está aberto com o servidor rodando |

> 💡 O servidor precisa ficar aberto no terminal enquanto você usa a página. Se fechar o terminal, o site para de funcionar.

---

## Sobre a pasta `node_modules`

Ao rodar `npm install`, uma pasta chamada `node_modules` é criada automaticamente. Ela contém todas as **bibliotecas externas** que o projeto usa.

| Biblioteca instalada | Para que serve |
|---|---|
| `express` | Cria o servidor web e as rotas da API |
| `cors` | Permite que a página HTML acesse a API sem erros de segurança |
| *(demais pastas)* | Dependências internas do `express` e do `cors` |

### O que você precisa saber

- **Nunca edite** nada dentro de `node_modules`
- **Nunca envie** para o GitHub — a pasta é grande e desnecessária
- Se deletar a pasta acidentalmente, basta rodar `npm install` novamente e tudo volta
- O arquivo `package.json` é o que realmente importa guardar — ele registra tudo que precisa ser reinstalado

> 💡 Em projetos com GitHub, cria-se um arquivo `.gitignore` para que a pasta `node_modules` seja ignorada automaticamente ao enviar o código.

---

## Endpoints da API

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/partners` | Criar parceiro |
| `GET` | `/partners/:id` | Buscar parceiro pelo ID |
| `GET` | `/partners/search?lat=&long=` | Parceiro mais próximo |
| `GET` | `/partners` | Listar todos os parceiros |

## Exemplo de corpo para POST /partners

```json
{
  "id": "1",
  "tradingName": "Adega da Cerveja - Pinheiros",
  "ownerName": "Zé da Silva",
  "document": "1432132123891/0001",
  "address": {
    "type": "Point",
    "coordinates": [-46.57421, -21.785741]
  },
  "coverageArea": {
    "type": "MultiPolygon",
    "coordinates": [
      [[[30, 20], [45, 40], [10, 40], [30, 20]]],
      [[[15, 5], [40, 10], [10, 20], [5, 10], [15, 5]]]
    ]
  }
}
```
