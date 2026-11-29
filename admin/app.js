/* Dashboard konten portofolio — vanilla JS, menyimpan lewat GitHub REST API. */

(function () {
  'use strict';

  var OWNER = 'felixreuss29-eng';
  var REPO = 'faisalakbarportfolio';
  var BRANCH = 'main';
  var FILE = 'data/content.js';
  var API = 'https://api.github.com';
  var STORE_KEY = 'fa-dashboard-token';

  var FIELDS = {
    work: [
      { key: 'name', label: 'Nama karya' },
      { key: 'category', label: 'Kategori', bilingual: true },
      { key: 'description', label: 'Deskripsi', bilingual: true, multiline: true },
      { key: 'url', label: 'Tautan (https://...)' },
      { key: 'image', label: 'Gambar (mis. assets/faisalnews-web.png)' }
    ],
    skills: [
      { key: 'title', label: 'Judul keahlian', bilingual: true },
      { key: 'details', label: 'Daftar kemampuan', bilingual: true, multiline: true }
    ],
    awards: [
      { key: 'type', label: 'Jenis / kategori', bilingual: true },
      { key: 'title', label: 'Judul penghargaan', bilingual: true },
      { key: 'desc', label: 'Deskripsi', bilingual: true, multiline: true }
    ]
  };

  var state = { token: '', sha: '', data: null, dirty: false };

  function byId(id) { return document.getElementById(id); }

  var tokenInput = byId('token');
  var remember = byId('remember');
  var connectBtn = byId('connectBtn');
  var connectStatus = byId('connectStatus');
  var connectCard = byId('connectCard');
  var workspace = byId('workspace');
  var saveBtn = byId('saveBtn');
  var saveStatus = byId('saveStatus');
  var dirtyEl = byId('dirty');
  var disconnectBtn = byId('disconnectBtn');

  function setStatus(node, message, type) {
    var base = node === saveStatus ? 'status save-status' : 'status';
    node.textContent = message;
    node.className = base + (type ? ' is-' + type : '');
  }

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function pad(index) { return String(index + 1).padStart(2, '0'); }

  function authHeaders() {
    return {
      Authorization: 'Bearer ' + state.token,
      Accept: 'application/vnd.github+json'
    };
  }

  function check(response) {
    if (response.ok) return response.json();
    return response.json()
      .catch(function () { return {}; })
      .then(function (body) {
        throw new Error(body.message || ('HTTP ' + response.status));
      });
  }

  function fromBase64(value) {
    var binary = atob(String(value).replace(/\s/g, ''));
    var bytes = new Uint8Array(binary.length);
    for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function toBase64(value) {
    var bytes = new TextEncoder().encode(value);
    var binary = '';
    Array.prototype.forEach.call(bytes, function (byte) {
      binary += String.fromCharCode(byte);
    });
    return btoa(binary);
  }

  function parseData(text) {
    var json = text
      .replace(/^\s*window\.PORTFOLIO_DATA\s*=\s*/, '')
      .replace(/;\s*$/, '')
      .trim();
    var parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object') throw new Error('Format data tidak dikenali');
    ['work', 'skills', 'awards'].forEach(function (key) {
      if (!Array.isArray(parsed[key])) parsed[key] = [];
    });
    return parsed;
  }

  function serialize(data) {
    return 'window.PORTFOLIO_DATA = ' + JSON.stringify(data, null, 2) + ';\n';
  }

  function newItem(kind) {
    if (kind === 'work') {
      return {
        name: '',
        category: { id: '', en: '' },
        description: { id: '', en: '' },
        url: 'https://',
        image: 'assets/'
      };
    }
    if (kind === 'skills') {
      return { title: { id: '', en: '' }, details: { id: '', en: '' } };
    }
    return { type: { id: '', en: '' }, title: { id: '', en: '' }, desc: { id: '', en: '' } };
  }

  function markDirty() {
    state.dirty = true;
    dirtyEl.textContent = 'Ada perubahan belum disimpan';
    dirtyEl.classList.add('is-dirty');
  }

  function clearDirty() {
    state.dirty = false;
    dirtyEl.textContent = 'Belum ada perubahan';
    dirtyEl.classList.remove('is-dirty');
  }

  function onInput(event) {
    var input = event.currentTarget;
    var item = state.data[input.dataset.kind][Number(input.dataset.index)];
    if (!item) return;
    if (input.dataset.lang) {
      if (!item[input.dataset.field] || typeof item[input.dataset.field] !== 'object') {
        item[input.dataset.field] = { id: '', en: '' };
      }
      item[input.dataset.field][input.dataset.lang] = input.value;
    } else {
      item[input.dataset.field] = input.value;
    }
    markDirty();
  }

  function addField(host, item, field, kind, index) {
    var wrap = make('div', 'field');
    wrap.appendChild(make('span', '', field.label));

    var langs = make('div', 'field__langs');

    function build(lang) {
      var box = make('div', 'field__lang');
      if (lang) {
        box.appendChild(make('label', '', lang === 'id' ? 'BAHASA INDONESIA' : 'ENGLISH'));
      }

      var input = field.multiline ? document.createElement('textarea') : document.createElement('input');
      if (!field.multiline) input.type = 'text';

      if (lang) {
        if (!item[field.key] || typeof item[field.key] !== 'object') {
          item[field.key] = { id: '', en: '' };
        }
        input.value = item[field.key][lang] || '';
      } else {
        input.value = item[field.key] || '';
      }

      input.dataset.kind = kind;
      input.dataset.index = String(index);
      input.dataset.field = field.key;
      if (lang) input.dataset.lang = lang;
      input.addEventListener('input', onInput);

      box.appendChild(input);
      return box;
    }

    if (field.bilingual) {
      langs.appendChild(build('id'));
      langs.appendChild(build('en'));
    } else {
      langs.appendChild(build(''));
    }

    wrap.appendChild(langs);
    host.appendChild(wrap);
  }

  function swap(items, a, b) {
    var temp = items[a];
    items[a] = items[b];
    items[b] = temp;
  }

  function renderItems(kind) {
    var host = byId('items-' + kind);
    host.textContent = '';

    var items = state.data[kind];
    if (!items.length) {
      host.appendChild(make('div', 'empty', 'Belum ada item. Tambahkan satu dengan tombol di atas.'));
      return;
    }

    items.forEach(function (item, index) {
      var card = make('article', 'item');
      var head = make('div', 'item__head');
      head.appendChild(make('span', 'item__no', pad(index)));

      var actions = make('div', 'item__actions');
      [
        ['up', '↑ Naik'],
        ['down', '↓ Turun'],
        ['remove', 'Hapus']
      ].forEach(function (action) {
        var button = make('button', action[0] === 'remove' ? 'is-danger' : '', action[1]);
        button.type = 'button';
        button.addEventListener('click', function () {
          if (action[0] === 'remove') {
            if (!window.confirm('Hapus item ini?')) return;
            items.splice(index, 1);
          } else if (action[0] === 'up' && index > 0) {
            swap(items, index, index - 1);
          } else if (action[0] === 'down' && index < items.length - 1) {
            swap(items, index, index + 1);
          } else {
            return;
          }
          markDirty();
          renderItems(kind);
        });
        actions.appendChild(button);
      });
      head.appendChild(actions);
      card.appendChild(head);

      var fields = make('div', 'fields');
      FIELDS[kind].forEach(function (field) {
        addField(fields, item, field, kind, index);
      });
      card.appendChild(fields);
      host.appendChild(card);
    });
  }

  function renderAll() {
    Object.keys(FIELDS).forEach(renderItems);
  }

  function connect() {
    var token = tokenInput.value.trim();
    if (!token) {
      setStatus(connectStatus, 'Masukkan token GitHub terlebih dahulu.', 'error');
      return;
    }

    state.token = token;
    if (remember.checked) {
      localStorage.setItem(STORE_KEY, token);
      sessionStorage.removeItem(STORE_KEY);
    } else {
      sessionStorage.setItem(STORE_KEY, token);
      localStorage.removeItem(STORE_KEY);
    }

    connectBtn.disabled = true;
    setStatus(connectStatus, 'Menghubungkan ke GitHub...');

    fetch(API + '/repos/' + OWNER + '/' + REPO + '/contents/' + FILE + '?ref=' + BRANCH, {
      headers: authHeaders()
    })
      .then(check)
      .then(function (json) {
        state.sha = json.sha;
        state.data = parseData(fromBase64(json.content));
        connectCard.hidden = true;
        workspace.hidden = false;
        disconnectBtn.hidden = false;
        renderAll();
        clearDirty();
        setStatus(saveStatus, 'Data berhasil dimuat. Siap mengedit.');
      })
      .catch(function (error) {
        setStatus(connectStatus, 'Gagal terhubung: ' + error.message, 'error');
      })
      .finally(function () {
        connectBtn.disabled = false;
      });
  }

  function save() {
    if (!state.data) return;
    saveBtn.disabled = true;
    setStatus(saveStatus, 'Menyimpan ke GitHub...');

    var body = {
      message: 'Update portfolio content from dashboard',
      content: toBase64(serialize(state.data)),
      branch: BRANCH
    };
    if (state.sha) body.sha = state.sha;

    fetch(API + '/repos/' + OWNER + '/' + REPO + '/contents/' + FILE, {
      method: 'PUT',
      headers: Object.assign(authHeaders(), { 'Content-Type': 'application/json' }),
      body: JSON.stringify(body)
    })
      .then(check)
      .then(function (json) {
        if (json.content && json.content.sha) state.sha = json.content.sha;
        clearDirty();
        setStatus(
          saveStatus,
          'Tersimpan. Tunggu ±1 menit sampai GitHub Pages selesai build, lalu segar halaman website.',
          'ok'
        );
      })
      .catch(function (error) {
        setStatus(saveStatus, 'Gagal menyimpan: ' + error.message, 'error');
      })
      .finally(function () {
        saveBtn.disabled = false;
      });
  }

  connectBtn.addEventListener('click', connect);
  saveBtn.addEventListener('click', save);

  disconnectBtn.addEventListener('click', function () {
    localStorage.removeItem(STORE_KEY);
    sessionStorage.removeItem(STORE_KEY);
    state = { token: '', sha: '', data: null, dirty: false };
    tokenInput.value = '';
    remember.checked = false;
    workspace.hidden = true;
    connectCard.hidden = false;
    disconnectBtn.hidden = true;
    setStatus(connectStatus, 'Terputus. Token dihapus dari browser ini.');
  });

  document.querySelectorAll('.tabs button').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('.tabs button').forEach(function (other) {
        var active = other === button;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.panel').forEach(function (panel) {
        panel.hidden = panel.id !== 'panel-' + button.dataset.tab;
      });
    });
  });

  document.querySelectorAll('[data-add]').forEach(function (button) {
    button.addEventListener('click', function () {
      var kind = button.dataset.add;
      state.data[kind].push(newItem(kind));
      markDirty();
      renderItems(kind);
    });
  });

  var saved = localStorage.getItem(STORE_KEY) || sessionStorage.getItem(STORE_KEY);
  if (saved) {
    tokenInput.value = saved;
    remember.checked = Boolean(localStorage.getItem(STORE_KEY));
    connect();
  }
})();
