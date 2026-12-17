'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { criarRepositorio } = require('../repositorio');

function pastaTemporaria() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'agenda-'));
}

test('lista vazia quando o arquivo ainda não existe', () => {
  const repo = criarRepositorio(path.join(pastaTemporaria(), 'contatos.json'));
  assert.deepEqual(repo.listar(), []);
});

test('o que foi salvo continua lá numa nova instância (simula fechar e abrir o app)', () => {
  const arquivo = path.join(pastaTemporaria(), 'sub', 'contatos.json');
  const contatos = [{ id: '1', nome: 'Maria', telefone: '99988887777' }];
  criarRepositorio(arquivo).salvar(contatos);
  assert.deepEqual(criarRepositorio(arquivo).listar(), contatos);
});

test('arquivo corrompido vira lista vazia e é preservado numa cópia', () => {
  const pasta = pastaTemporaria();
  const arquivo = path.join(pasta, 'contatos.json');
  fs.writeFileSync(arquivo, '{ isto não é json');
  assert.deepEqual(criarRepositorio(arquivo).listar(), []);
  assert.ok(fs.readdirSync(pasta).some((n) => n.includes('corrompido')));
});
