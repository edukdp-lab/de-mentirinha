// ===================== PWA INSTALL =====================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

// ===================== UTIL =====================
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  $('#clock').textContent = `${h}:${m}`;
}
updateClock();
setInterval(updateClock, 15000);

// ===================== NAVIGATION =====================
function openApp(id) {
  $('#home-screen').classList.remove('active');
  $$('.app-screen').forEach(s => s.classList.remove('active'));
  $(`#app-${id}`).classList.add('active');
}
function goHome() {
  $$('.app-screen').forEach(s => s.classList.remove('active'));
  $('#home-screen').classList.add('active');
}

$$('.app-icon[data-app]').forEach(btn => {
  btn.addEventListener('click', () => openApp(btn.dataset.app));
});
$$('[data-back]').forEach(btn => {
  btn.addEventListener('click', goHome);
});

// disabled "real" icon just gives a little shake, no navigation
$('.app-icon.disabled')?.addEventListener('click', (e) => {
  const icon = e.currentTarget.querySelector('.icon-glyph');
  icon.animate(
    [{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(0)' }],
    { duration: 250 }
  );
});

// ===================== PARODY DISCLAIMER MODAL =====================
const parodyModal = $('#parody-modal');
$('#disclaimer-trigger').addEventListener('click', () => parodyModal.classList.remove('hidden'));
$('#parody-close').addEventListener('click', () => parodyModal.classList.add('hidden'));
if (!localStorage.getItem('dm-seen-disclaimer')) {
  parodyModal.classList.remove('hidden');
  localStorage.setItem('dm-seen-disclaimer', '1');
}

// =====================================================
// APP 1 — QUASECHEGA (delivery)
// =====================================================
const DELIVERY_ITEMS = [
  { emoji: '🥟', name: 'Coxinha Celestial', meta: 'Lanchonete da Esquina · 24min', price: 'R$ 14,90' },
  { emoji: '🍕', name: 'Pizza do Seu Zé', meta: 'Pizzaria Zé · 38min', price: 'R$ 42,00' },
  { emoji: '🍇', name: 'Açaí Quântico 500ml', meta: 'Açaiteria Fractal · 19min', price: 'R$ 22,50' },
  { emoji: '🍔', name: 'X-Tudo Existencial', meta: 'Lanches do Bairro · 31min', price: 'R$ 28,00' },
  { emoji: '🍜', name: 'Lámen de Domingo', meta: 'Casa do Lámen · 27min', price: 'R$ 35,00' },
];

let deliveryCart = 0;
const deliveryListEl = $('#delivery-list');
DELIVERY_ITEMS.forEach((item, i) => {
  const row = document.createElement('div');
  row.className = 'list-item';
  row.innerHTML = `
    <span class="list-item-emoji">${item.emoji}</span>
    <span class="list-item-info">
      <div class="list-item-name">${item.name}</div>
      <div class="list-item-meta">${item.meta}</div>
    </span>
    <span class="list-item-price">${item.price}</span>
    <button class="add-btn" data-i="${i}">+</button>
  `;
  deliveryListEl.appendChild(row);
});
deliveryListEl.addEventListener('click', (e) => {
  if (e.target.classList.contains('add-btn')) {
    deliveryCart++;
    $('#delivery-cart-pill').textContent = deliveryCart;
    if (deliveryCart === 1) $('#delivery-checkout-bar').classList.remove('hidden');
  }
});

const deliveryMsgs = [
  'o entregador tá quase saindo, relaxa',
  'restaurante confirmou, só preparando',
  'já saiu! provavelmente.',
  'tá pertinho, juro',
];
let deliveryTimer = null;
$('#delivery-checkout-bar').addEventListener('click', () => {
  $('#delivery-list-view').classList.add('hidden');
  $('#delivery-checkout-bar').classList.add('hidden');
  $('#delivery-track-view').classList.remove('hidden');
  $('#delivery-reset-btn').classList.add('hidden');

  let eta = 12;
  let pct = 12;
  $('#eta-time').textContent = eta;
  $('#track-dot').style.left = pct + '%';
  $('#tracking-msg').textContent = deliveryMsgs[0];

  clearInterval(deliveryTimer);
  deliveryTimer = setInterval(() => {
    eta = Math.max(0, eta - 1);
    pct = Math.min(88, pct + 7);
    $('#eta-time').textContent = eta;
    $('#track-dot').style.left = pct + '%';
    $('#tracking-msg').textContent = deliveryMsgs[Math.min(3, 3 - Math.floor(eta / 4))];
    if (eta === 0) {
      clearInterval(deliveryTimer);
      $('#tracking-msg').textContent = 'foi entregue ao vizinho de cima por engano 😅 mas a fome já passou, né?';
      $('#delivery-reset-btn').classList.remove('hidden');
    }
  }, 1000);
});
$('#delivery-reset-btn').addEventListener('click', () => {
  deliveryCart = 0;
  $('#delivery-cart-pill').textContent = '0';
  $('#delivery-track-view').classList.add('hidden');
  $('#delivery-list-view').classList.remove('hidden');
});

// =====================================================
// APP 2 — CARRINHO CHEIO (marketplace)
// =====================================================
const MARKET_ITEMS = [
  { emoji: '🎧', name: 'Fone Sem Fio Talvez', price: 'R$ 189,00' },
  { emoji: '👟', name: 'Tênis Edição Quase', price: 'R$ 349,90' },
  { emoji: '⌚', name: 'Relógio Atrasado Smart', price: 'R$ 599,00' },
  { emoji: '🧴', name: 'Creme Milagre Genérico', price: 'R$ 59,90' },
  { emoji: '🎮', name: 'Controle Extra (sem uso)', price: 'R$ 279,00' },
  { emoji: '🧥', name: 'Jaqueta de Mentirinha', price: 'R$ 219,00' },
];

let marketCart = 0;
const marketGridEl = $('#market-grid');
MARKET_ITEMS.forEach((item, i) => {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-emoji">${item.emoji}</div>
    <div class="product-name">${item.name}</div>
    <div class="product-price">${item.price}</div>
    <button class="product-add" data-i="${i}">adicionar</button>
  `;
  marketGridEl.appendChild(card);
});
marketGridEl.addEventListener('click', (e) => {
  if (e.target.classList.contains('product-add')) {
    marketCart++;
    $('#market-cart-pill').textContent = marketCart;
    if (marketCart === 1) $('#market-checkout-bar').classList.remove('hidden');
  }
});

const marketStatusSteps = [
  'processando pagamento de mentirinha...',
  'verificando seu limite imaginário...',
  'quase lá, só mais um instante...',
];
$('#market-checkout-bar').addEventListener('click', () => {
  $('#market-grid-view').classList.add('hidden');
  $('#market-checkout-bar').classList.add('hidden');
  $('#market-checkout-view').classList.remove('hidden');
  $('#market-spinner').style.display = 'block';
  $('#market-reset-btn').classList.add('hidden');

  let step = 0;
  $('#market-status').textContent = marketStatusSteps[0];
  const stepTimer = setInterval(() => {
    step++;
    if (step < marketStatusSteps.length) {
      $('#market-status').textContent = marketStatusSteps[step];
    } else {
      clearInterval(stepTimer);
      $('#market-spinner').style.display = 'none';
      $('#market-status').textContent = 'recusado pelo seu bolso, não pelo banco 😂 mas o carrinho ficou lindo.';
      $('#market-reset-btn').classList.remove('hidden');
    }
  }, 1200);
});
$('#market-reset-btn').addEventListener('click', () => {
  marketCart = 0;
  $('#market-cart-pill').textContent = '0';
  $('#market-checkout-view').classList.add('hidden');
  $('#market-grid-view').classList.remove('hidden');
});

// =====================================================
// APP 3 — ROLAGEM INFINITA (feed)
// =====================================================
const FEED_USERS = ['vidareal_94', 'café.às.3h', 'sextou_oficial', 'ninguem_te_avisou', 'tela.cheia', 'meio.dia.já', 'procrastinando_pro'];
const FEED_CAPTIONS = [
  'hoje eu ia produzir mas decidi descansar os olhos rolando a tela',
  'ninguém perguntou mas aqui vai meu dia em 1 frase: cansativo',
  'achei uma coisa engraçada e esqueci o que era',
  'rolando até achar algo que valha a pena, ainda não achei',
  'esse post não tem propósito, igual eu às 23h',
  'dopamina de graça, ninguém manda em mim',
  'se você chegou até aqui, também tá enrolando',
  'mais um scroll, mais um pouquinho de nada',
];

function buildFeedCard() {
  const user = FEED_USERS[Math.floor(Math.random() * FEED_USERS.length)];
  const caption = FEED_CAPTIONS[Math.floor(Math.random() * FEED_CAPTIONS.length)];
  const likes = Math.floor(Math.random() * 900) + 12;
  const card = document.createElement('div');
  card.className = 'feed-card';
  card.innerHTML = `
    <div class="feed-card-head">
      <span class="feed-avatar"></span>
      <span class="feed-user">@${user}</span>
    </div>
    <p class="feed-caption">${caption}</p>
    <div class="feed-actions">
      <span class="feed-like" data-likes="${likes}">♡ <span class="like-count">${likes}</span></span>
      <span>💬 ${Math.floor(likes / 9)}</span>
    </div>
  `;
  return card;
}

const feedListEl = $('#feed-list');
const feedBodyEl = $('#feed-body');
function appendFeedBatch(n) {
  for (let i = 0; i < n; i++) feedListEl.appendChild(buildFeedCard());
}
appendFeedBatch(6);
feedBodyEl.addEventListener('scroll', () => {
  if (feedBodyEl.scrollTop + feedBodyEl.clientHeight > feedBodyEl.scrollHeight - 200) {
    appendFeedBatch(4);
  }
});
feedListEl.addEventListener('click', (e) => {
  const likeEl = e.target.closest('.feed-like');
  if (!likeEl) return;
  const liked = likeEl.classList.toggle('liked');
  const countEl = likeEl.querySelector('.like-count');
  let count = parseInt(likeEl.dataset.likes, 10);
  count = liked ? count + 1 : count - 1;
  likeEl.dataset.likes = count;
  countEl.textContent = count;
  likeEl.firstChild.textContent = liked ? '♥ ' : '♡ ';
});

// =====================================================
// APP 4 — QUASE MATCH (date/swipe)
// =====================================================
const SWIPE_PROFILES = [
  { emoji: '🦝', name: 'Guaxinim, 2 anos', bio: 'procurando lixeira boa. compromisso? talvez.' },
  { emoji: '🧦', name: 'Meia Solitária, idade?', bio: 'perdi meu par na lavanderia. ainda espero.' },
  { emoji: '🪴', name: 'Suculenta, imortal', bio: 'preciso de pouca atenção, igual você no momento.' },
  { emoji: '☕', name: 'Café Requentado, 14min', bio: 'ainda dá pra tomar. ainda dá pra tentar.' },
  { emoji: '📦', name: 'Encomenda, em rota', bio: 'previsão de chegada incerta, mas eu apareço.' },
  { emoji: '🌙', name: 'Madrugada, 2h47', bio: 'só apareço quando você devia tá dormindo.' },
];

const matchSubMsgs = [
  'ele(a) desconectou.',
  'foi só um match, não um futuro.',
  'já era. mas foi bonito enquanto durou (3 segundos).',
  'conversa não veio junto.',
];

let swipeIndex = 0;
let lostMatches = 0;
const swipeStackEl = $('#swipe-stack');

function renderSwipeStack() {
  swipeStackEl.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const profile = SWIPE_PROFILES[(swipeIndex + i) % SWIPE_PROFILES.length];
    const card = document.createElement('div');
    card.className = 'swipe-card';
    card.style.zIndex = 3 - i;
    card.style.transform = `scale(${1 - i * 0.04}) translateY(${i * 10}px)`;
    card.innerHTML = `
      <span class="swipe-card-emoji">${profile.emoji}</span>
      <div class="swipe-name">${profile.name}</div>
      <div class="swipe-bio">${profile.bio}</div>
    `;
    swipeStackEl.appendChild(card);
  }
}
renderSwipeStack();

function nextSwipeCard(liked) {
  const topCard = swipeStackEl.firstElementChild ? swipeStackEl.children[swipeStackEl.children.length - 1] : null;
  // animate the actual top (visually first) card
  const front = swipeStackEl.children[0];
  if (front) {
    front.style.transition = 'transform 0.35s ease, opacity 0.35s ease';
    front.style.transform = `translateX(${liked ? 300 : -300}px) rotate(${liked ? 18 : -18}deg)`;
    front.style.opacity = '0';
  }
  swipeIndex++;

  if (liked && Math.random() < 0.4) {
    setTimeout(() => {
      $('#match-sub-msg').textContent = matchSubMsgs[Math.floor(Math.random() * matchSubMsgs.length)];
      $('#match-overlay').classList.remove('hidden');
      lostMatches++;
      $('#date-counter').textContent = `${lostMatches} perdidos`;
      const widgetMatches = $('#widget-matches');
      if (widgetMatches) widgetMatches.textContent = lostMatches;
      setTimeout(() => {
        $('#match-overlay').classList.add('hidden');
        renderSwipeStack();
      }, 1600);
    }, 250);
  } else {
    setTimeout(renderSwipeStack, 280);
  }
}
$('#swipe-like').addEventListener('click', () => nextSwipeCard(true));
$('#swipe-pass').addEventListener('click', () => nextSwipeCard(false));

// =====================================================
// APP 5 — TÁ DIGITANDO (chat)
// =====================================================
const chatThreadEl = $('#chat-thread');
const typingIndicatorEl = $('#typing-indicator');
const openerLines = ['oi!', 'tudo bem?', 'vi sua mensagem', 'kkkk verdade', 'depois te conto', 'bora marcar algo', 'tô meio ocupada(o) hj'];

function addBubble(text, who) {
  const b = document.createElement('div');
  b.className = `chat-bubble ${who}`;
  b.textContent = text;
  chatThreadEl.appendChild(b);
  chatThreadEl.scrollTop = chatThreadEl.scrollHeight;
}

// seed one opener from "them" so the thread doesn't look empty
addBubble(openerLines[0], 'them');

let typingForever = null;
$('#chat-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#chat-input');
  const text = input.value.trim();
  if (!text) return;
  addBubble(text, 'me');
  input.value = '';

  clearTimeout(typingForever);
  typingIndicatorEl.classList.remove('hidden');
  chatThreadEl.scrollTop = chatThreadEl.scrollHeight;
  // "digitando..." starts, and conveniently never finishes
  typingForever = setTimeout(() => {
    // it never resolves into a message — that's the whole joke
  }, 999999);
});

// ===================== CRÉDITOS FAKE =====================
document.addEventListener('DOMContentLoaded', () => {
  let saldo = localStorage.getItem('saldoFake');
  if (saldo === null) {
    saldo = 50.00;
    localStorage.setItem('saldoFake', saldo);
  } else {
    saldo = parseFloat(saldo);
  }
  
  const saldoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(saldo);
  
  const saldoEl = $('#valor-saldo-fake');
  if (saldoEl) {
    saldoEl.textContent = saldoFormatado;
  }
});
