'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const lista = document.getElementById('lista');
  const contador = document.getElementById('contador');
  const vazio = document.getElementById('vazio');
  const formulario = document.getElementById('formulario');
  const CHAVE_EXCLUIDOS = 'contatos_excluidos_v1';

  function obterExcluidos() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE_EXCLUIDOS)) || [];
    } catch {
      return [];
    }
  }

  function salvarExcluido(chaveContato) {
    const excluidos = obterExcluidos();
    if (!excluidos.includes(chaveContato)) {
      excluidos.push(chaveContato);
      localStorage.setItem(CHAVE_EXCLUIDOS, JSON.stringify(excluidos));
    }
  }

  formulario.addEventListener('submit', () => {
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim() || 'Sem telefone';
    const chave = `${nome}|${telefone}`;
    const excluidos = obterExcluidos().filter((item) => item !== chave);
    localStorage.setItem(CHAVE_EXCLUIDOS, JSON.stringify(excluidos));
  });

  function atualizarContadorEVazio() {
    const itensVisiveis = lista.querySelectorAll('li').length;
    contador.textContent = itensVisiveis === 1 ? '1 contato' : `${itensVisiveis} contatos`;
    vazio.hidden = itensVisiveis > 0;
  }

  function processarItem(itemLi) {
    const nomeEl = itemLi.querySelector('.nome');
    const telEl = itemLi.querySelector('.telefone');
    if (!nomeEl || !telEl) return;

    const chaveContato = `${nomeEl.textContent.trim()}|${telEl.textContent.trim()}`;

    if (obterExcluidos().includes(chaveContato)) {
      itemLi.remove();
      atualizarContadorEVazio();
      return;
    }

    if (itemLi.querySelector('.btn-excluir')) return;

    const btnExcluir = document.createElement('button');
    btnExcluir.type = 'button';
    btnExcluir.className = 'btn-excluir';
    btnExcluir.textContent = 'Excluir';

    btnExcluir.addEventListener('click', () => {
      salvarExcluido(chaveContato);
      itemLi.remove();
      atualizarContadorEVazio();
    });

    itemLi.appendChild(btnExcluir);
  }

  // Roda imediatamente para itens que já estejam na tela
  lista.querySelectorAll('li').forEach(processarItem);

  // Observa sempre que novos contatos forem desenhados
  const observador = new MutationObserver(() => {
    lista.querySelectorAll('li').forEach(processarItem);
    atualizarContadorEVazio();
  });

  observador.observe(lista, { childList: true });
});
