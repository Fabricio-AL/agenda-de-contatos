'use strict';

const fs = require('node:fs');
const path = require('node:path');

/**
 Repositório: a única parte do app que lê e escreve o arquivo JSON.
 Recebe o caminho do arquivo (no app real: app.getPath('userData') + 'contatos.json'),
  então não depende do Electron e pode ser testado com uma pasta temporária.
 */
function criarRepositorio(caminhoArquivo) {
  function listar() {
    try {
      const lista = JSON.parse(fs.readFileSync(caminhoArquivo, 'utf8'));
      return Array.isArray(lista) ? lista : [];
    } catch (erro) {
      if (erro.code === 'ENOENT') return []; 
      //  guarda uma cópia para não perder dados e começa vazio.
      try { fs.renameSync(caminhoArquivo, `${caminhoArquivo}.corrompido-${Date.now()}`); } catch {}
      return [];
    }
  }

  function salvar(contatos) {
    fs.mkdirSync(path.dirname(caminhoArquivo), { recursive: true });
    // Escreve num temporário e renomeia: não deixa o JSON pela metade se o app fechar no meio.
    const temporario = `${caminhoArquivo}.tmp`;
    fs.writeFileSync(temporario, JSON.stringify(contatos, null, 2), 'utf8');
    fs.renameSync(temporario, caminhoArquivo);
  }

  return { listar, salvar };
}

module.exports = { criarRepositorio };
