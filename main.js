'use strict';

const { app, BrowserWindow, Menu, ipcMain, nativeImage } = require('electron');
const path = require('node:path');
const service = require('./service');
const { criarRepositorio } = require('./repositorio');

let janela = null;

// O repositório só é criado depois que o app está pronto
let repositorio = null;

// IPC: ipcMain.handle <-> ipcRenderer.invoke

ipcMain.handle('contatos:listar', () => {
  return { ok: true, contatos: repositorio.listar() };
});

ipcMain.handle('contatos:adicionar', (_evento, dados) => {
  const resultado = service.adicionarContato(repositorio.listar(), dados);
  if (!resultado.ok) {
    return { ok: false, mensagem: resultado.mensagem };
  }
  repositorio.salvar(resultado.contatos);
  return { ok: true, contatos: resultado.contatos };
});

// Janela e menu 

function criarJanela() {
  const icone = nativeImage.createFromPath(path.join(__dirname, 'icon.png'));

  janela = new BrowserWindow({
    width: 460,
    height: 640,
    minWidth: 360,
    minHeight: 480,
    title: 'Agenda de Contatos',
    icon: icone,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  janela.setIcon(icone);
  janela.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  janela.on('closed', () => { janela = null; });
}

function criarMenu() {
  const ehMac = process.platform === 'darwin';

  const modelo = [
    ...(ehMac ? [{ role: 'appMenu' }] : []),
    {
      label: 'Arquivo',
      submenu: [
        {
          label: 'Novo contato',
          accelerator: 'CmdOrCtrl+N',
          click: () => {
            if (janela && !janela.isDestroyed()) {
              janela.focus();
              janela.webContents.send('menu:novo-contato');
            }
          },
        },
        { type: 'separator' },
        ehMac ? { role: 'close', label: 'Fechar janela' } : { role: 'quit', label: 'Sair' },
      ],
    },
    {
      label: 'Editar',
      submenu: [
        { role: 'undo', label: 'Desfazer' },
        { role: 'redo', label: 'Refazer' },
        { type: 'separator' },
        { role: 'cut', label: 'Recortar' },
        { role: 'copy', label: 'Copiar' },
        { role: 'paste', label: 'Colar' },
        { role: 'selectAll', label: 'Selecionar tudo' },
      ],
    },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(modelo));
}

app.whenReady().then(() => {
  repositorio = criarRepositorio(path.join(app.getPath('userData'), 'contatos.json'));
  criarMenu();
  criarJanela();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) criarJanela();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
