# Agenda de Contatos

Aplicativo  desenvolvido com Electron para cadastrar e armazenar contatos... Possui um formulário com nome e telefone, botão para adicionar e uma lista com os contatos cadastrados.

Os dados são armazenados em um arquivo JSON, permitindo manter os contatos salvos mesmo após fechar o aplicativo.

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o aplicativo:

```bash
npm start
```

Execute os testes:

```bash
npm test
```

## Estrutura e funcionamento

O cadastro passa pelas seguintes etapas:

```text
renderer/renderer.js → preload.js → main.js → service.js → repositorio.js → contatos.json
```

1. **renderer/renderer.js:** recebe os dados do formulário e solicita o cadastro do contato.
2. **preload.js:** disponibiliza as funções de comunicação entre a tela e o processo principal por meio de `window.api`.
3. **main.js:** recebe as solicitações utilizando `ipcMain.handle` e encaminha os dados para o service.
4. **service.js:** valida os dados, verifica se o nome foi preenchido e se o telefone já está cadastrado.
5. **repositorio.js:** realiza a leitura e a gravação dos contatos no arquivo `contatos.json`, localizado na pasta `userData`.
6. **Tela:** recebe o resultado da operação, atualiza a lista de contatos ou apresenta uma mensagem de erro.

## Menu

O aplicativo possui a opção **Arquivo > Novo contato**, com o atalho `Ctrl + N` no Windows ou `Cmd + N` no macOS.

Ao utilizar essa opção, o campo Nome recebe o foco automaticamente.

## Testes

Os testes são realizados com o módulo nativo `node:test`.

- `test/service.test.js`: testa as regras de cadastro.
- `test/repositorio.test.js`: testa a leitura e a gravação dos contatos.

## Instalador para Windows (.exe)

Para gerar o instalador em um computador Windows com Node.js instalado, execute:

```bash
npm install
npm run dist
```

O instalador será gerado na pasta `dist` com o seguinte nome:

```text
Agenda de Contatos Setup 1.0.0.exe
```

Também é possível gerar o instalador pelo GitHub:

1. Acesse a aba **Actions**.
2. Selecione **Instalador Windows**.
3. Clique em **Run workflow**.
4. Aguarde a execução.
5. Baixe o instalador na seção **Artifacts**.