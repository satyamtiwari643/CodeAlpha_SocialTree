// ==================== SOCIAL TREE v4 — CLEAN FULL-STACK APP ====================

const ICONS = {
  heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
  comment: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',
  share: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>',
  bookmark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>',
  send: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>',
  download: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
  lock: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
  clock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
  doubleCheck: '<svg width="16" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L7 17l-5-5"></path><path d="M22 10l-7.5 7.5L13 16"></path></svg>',
  file: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>',
  pin: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
  link: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>',
  settings: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
  dots: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
  phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>'
};

const CHAT_EMOJIS = [
  '😀', '😂', '😍', '🥳', '😎', '🙏', '👍',
  '❤️', '🔥', '✨', '🎉', '👏', '🤝', '💯',
  '😊', '🤔', '😅', '🙌', '🚀', '💻', '📸',
  '☕', '🌟', '✅', '⚡', '🎶', '📚', '🌳'
];

const COMMENT_REACTIONS = ['👍', '❤️', '😂', '🔥'];
const MSG_REACTIONS = ['👍', '❤️', '😂', '😮', '🙏'];

const COUNTRY_PHONE_RULES = {
  '+91': { len: 10, regex: /^[6-9]\d{9}$/, hint: 'Enter 10 digits starting with 6–9 for +91' },
  '+1':  { len: 10, regex: /^\d{10}$/, hint: 'Enter 10 digits for +1' },
  '+44': { len: 10, regex: /^\d{10}$/, hint: 'Enter 10 digits for +44' },
  '+971':{ len: 9,  regex: /^\d{9}$/,  hint: 'Enter 9 digits for +971' },
  '+61': { len: 9,  regex: /^\d{9}$/,  hint: 'Enter 9 digits for +61' },
  '+65': { len: 8,  regex: /^\d{8}$/,  hint: 'Enter 8 digits for +65' }
};

const BLOCKED_DOMAINS = new Set([
  'example.com', 'test.com', 'abc.com', 'xyz.com', 'fake.com', '123.com', 'mailinator.com', 'tempmail.com'
]);

// ==================== SOUND ENGINE (WEB AUDIO API) ====================
let audioCtx = null;

function playMessageSound(type) {
  if (!msgSettings.sound) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'send') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.start(now);
      osc.stop(now + 0.12);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.setValueAtTime(880, now + 0.09);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.23);
    }
  } catch (e) {}
}

// ==================== STORAGE & API HELPERS ====================
function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}

let isExpressOnline = false;

function getExpressUrl(path) {
  const configured = typeof EXPRESS_API_URL === 'string' ? EXPRESS_API_URL.trim().replace(/\/$/, '') : '';
  if (configured) return `${configured}${path}`;
  if (window.location.protocol.startsWith('http') && !window.location.hostname.endsWith('github.io')) {
    return path;
  }
  return `http://localhost:5000${path}`;
}

async function expressApi(path, options = {}) {
  const res = await fetch(getExpressUrl(path), {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Server error');
  return data;
}

// ==================== CLEANUP ANY OLD DEMO CACHE ====================
['st_users', 'st_posts', 'st_current_user', 'st_accounts', 'st2_users', 'st2_posts', 'st3_users', 'st3_posts'].forEach((k) => {
  try { localStorage.removeItem(k); } catch (e) {}
});

const LEGACY_DEMO_UIDS = new Set(['u_aarav', 'u_meera', 'u_rohan']);
function isRealUserDoc(u) {
  if (!u || !u.uid) return false;
  if (!u.name || !u.handle || !u.email) return false;
  if (LEGACY_DEMO_UIDS.has(u.uid)) return false;
  if (typeof u.email === 'string' && u.email.endsWith('@socialtree.in')) return false;
  return true;
}

function isRealPostDoc(p) {
  if (!p || !p.id) return false;
  if (String(p.id).startsWith('p_demo_')) return false;
  if (LEGACY_DEMO_UIDS.has(p.authorId)) return false;
  return true;
}

// ==================== APP STATE (100% REAL USERS ONLY) ====================
let currentUser = safeGet('st4_current_user', null);
if (currentUser && !isRealUserDoc(currentUser)) {
  currentUser = null;
  try { localStorage.removeItem('st4_current_user'); } catch (e) {}
}
let usersList = isFirebaseReady ? [] : safeGet('st4_users', []).filter(isRealUserDoc);
let postsList = isFirebaseReady ? [] : safeGet('st4_posts', []).filter(isRealPostDoc);
let savedPostIds = safeGet('st4_saved', []);
let notificationsList = safeGet('st4_notifications', []);
let localMessages = safeGet('st4_messages', {});
let unreadByPeer = safeGet('st4_unread_peers', {}); // { peerUid: count }
let msgSettings = safeGet('st4_msg_settings', { sound: true, readReceipts: true, defaultDisappear: 0 });
let chatPrefs = safeGet('st4_chat_prefs', {}); // { peerUid: { theme, customName, customAvatar, disappearMs } }

let activePage = 'feed';
let previousPage = 'feed';
let activeFeedFilter = 'all';
let activeBranch = 'All';
let exploreSearch = '';
let viewingProfileUid = null;
let activeChatPeerUid = null;
let authMode = 'login';
let pendingVerifyCreds = null;

let pendingPostMedia = null;
let pendingChatAttachment = null;
let pendingChatReply = null;
let pendingForwardMsg = null;
let openMsgMenuId = null;
let openCommentMenuKey = null;
let commentReplyTargets = {};
let pendingAvatarData = '';
let pendingCoverData = '';
let pendingChatCustomAvatar = '';

let unsubscribeChatMessages = null;
let unsubscribeChatMeta = null;
let unsubscribeGlobalChats = null;
let unsubscribeNotifications = null;
let presenceInterval = null;
let typingTimeout = null;
let lastNotifiedMsgTs = {}; // { chatId: ts } to prevent duplicate receive sound

// ==================== UTILITIES ====================
const toastEl = document.getElementById('toast');
const scrollViewport = document.getElementById('appScrollViewport');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toastEl.classList.add('hidden'), 2600);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlightHashtags(text) {
  return escapeHtml(text).replace(/(#[a-zA-Z0-9_]+)/g, '<span class="hashtag">$1</span>');
}

function isValidEmail(email) {
  const clean = (email || '').trim().toLowerCase();
  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(clean)) return false;
  const domain = clean.split('@')[1];
  return Boolean(domain && !BLOCKED_DOMAINS.has(domain));
}

function validatePhone(countryCode, digitsRaw) {
  const rule = COUNTRY_PHONE_RULES[countryCode] || { len: 10, regex: /^\d{10}$/, hint: 'Enter 10 digits' };
  const digits = (digitsRaw || '').replace(/\D/g, '');
  if (digits.length !== rule.len) {
    return { valid: false, message: `Mobile number for ${countryCode} must be exactly ${rule.len} digits.` };
  }
  if (/^(\d)\1+$/.test(digits)) {
    return { valid: false, message: 'Please enter a valid mobile number.' };
  }
  if (!rule.regex.test(digits)) {
    return { valid: false, message: rule.hint };
  }
  return { valid: true, digits, formatted: `${countryCode} ${digits}` };
}

function bindPhoneControls(selectId, inputId, hintId) {
  const sel = document.getElementById(selectId);
  const inp = document.getElementById(inputId);
  const hint = document.getElementById(hintId);
  if (!sel || !inp) return;

  const syncRule = () => {
    const rule = COUNTRY_PHONE_RULES[sel.value] || { len: 10, hint: 'Enter 10 digits' };
    inp.maxLength = rule.len;
    inp.placeholder = `${rule.len}-digit number`;
    inp.value = inp.value.replace(/\D/g, '').slice(0, rule.len);
    if (hint) hint.textContent = rule.hint;
  };

  sel.addEventListener('change', syncRule);
  inp.addEventListener('input', () => {
    const rule = COUNTRY_PHONE_RULES[sel.value] || { len: 10 };
    inp.value = inp.value.replace(/\D/g, '').slice(0, rule.len);
  });
  syncRule();
}

bindPhoneControls('authCountryCode', 'authPhone', 'authPhoneHint');
bindPhoneControls('setCountryCode', 'setPhone', 'setPhoneHint');

function getInitials(name) {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/);
  return parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].slice(0, 2).toUpperCase();
}

function renderAvatarContent(user, customAvatar = '') {
  const imgSrc = customAvatar || (user && user.avatarUrl);
  if (imgSrc) {
    return `<img src="${imgSrc}" alt="${escapeHtml(user ? user.name : 'User')}" />`;
  }
  return escapeHtml(getInitials(user ? user.name : 'U'));
}

function getPeerChatPref(peerUid) {
  return chatPrefs[peerUid] || { theme: 'default', customName: '', customAvatar: '', disappearMs: msgSettings.defaultDisappear || 0 };
}

function getPeerDisplayName(peer) {
  if (!peer) return 'User';
  const pref = getPeerChatPref(peer.uid);
  return pref.customName || peer.name;
}

function getChatId(uidA, uidB) {
  return [String(uidA), String(uidB)].sort().join('__');
}

function formatClockTime(ms) {
  const d = ms ? new Date(ms) : new Date();
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isVideoUrl(url) {
  if (!url) return false;
  return url.startsWith('data:video/') || /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

function isUserOnline(user) {
  if (!user || !user.isOnline) return false;
  return Date.now() - Number(user.lastSeenMs || 0) < 65000;
}

function formatPresenceText(user) {
  if (!user) return 'Offline';
  if (isUserOnline(user)) return 'Online';
  if (!user.lastSeenMs) return 'Offline';

  const last = new Date(user.lastSeenMs);
  const now = new Date();
  const isToday = last.toDateString() === now.toDateString();
  const timeStr = last.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  if (isToday) return `Last seen today at ${timeStr}`;
  const dateStr = last.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  return `Last seen ${dateStr} at ${timeStr}`;
}

function compressImageFile(file, maxDim = 1200, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

// ==================== MUTUAL FOLLOW PRIVACY CHECK ====================
function isFollowing(targetUid) {
  return currentUser && Array.isArray(currentUser.following) && currentUser.following.includes(targetUid);
}

function isMutualFollow(targetUser) {
  if (!currentUser || !targetUser) return false;
  if (currentUser.uid === targetUser.uid) return true;
  const iFollowThem = isFollowing(targetUser.uid);
  const theyFollowMe = Array.isArray(targetUser.following) && targetUser.following.includes(currentUser.uid);
  return iFollowThem && theyFollowMe;
}

function canViewFullProfile(targetUser) {
  if (!targetUser) return false;
  if (currentUser && currentUser.uid === targetUser.uid) return true;
  if (targetUser.privacy === 'mutual' || targetUser.privacy === 'followers') {
    return isMutualFollow(targetUser);
  }
  return true;
}

// ==================== FULL-PAGE ROUTER ====================
const pages = {
  auth: document.getElementById('authPage'),
  feed: document.getElementById('feedPage'),
  explore: document.getElementById('explorePage'),
  create: document.getElementById('createPage'),
  inbox: document.getElementById('inboxPage'),
  messageSettings: document.getElementById('messageSettingsPage'),
  chatSettings: document.getElementById('chatSettingsPage'),
  activity: document.getElementById('activityPage'),
  profile: document.getElementById('profilePage'),
  peopleList: document.getElementById('peopleListPage'),
  settings: document.getElementById('settingsPage')
};

function navigateTo(pageName, options = {}) {
  const protectedPages = ['create', 'inbox', 'messageSettings', 'chatSettings', 'profile', 'settings', 'activity'];
  if (protectedPages.includes(pageName) && !currentUser) {
    showToast('Please sign in first');
    setAuthMode('login');
    pageName = 'auth';
  }

  // If leaving Inbox, detach active chat listener so messages aren't mistakenly marked "Seen" while away!
  if (activePage === 'inbox' && pageName !== 'inbox') {
    detachActiveChatListeners();
  }

  if (activePage !== pageName && pageName === 'peopleList') {
    previousPage = activePage;
  }

  activePage = pageName;
  if (scrollViewport) {
    scrollViewport.classList.toggle('inbox-mode', pageName === 'inbox');
  }

  Object.keys(pages).forEach((key) => {
    pages[key].classList.toggle('hidden', key !== pageName);
  });

  document.querySelectorAll('.b-nav-btn').forEach((btn) => {
    const target = btn.dataset.page;
    const isActive =
      target === pageName ||
      ((pageName === 'settings' || pageName === 'peopleList') && target === 'profile') ||
      ((pageName === 'messageSettings' || pageName === 'chatSettings') && target === 'inbox');
    btn.classList.toggle('active', isActive);
  });

  if (pageName === 'feed') renderFeed();
  if (pageName === 'explore') renderExplore();
  if (pageName === 'create') prepareCreatePage(options.editPost || null);
  if (pageName === 'inbox') {
    renderInboxList();
    // Re-attach live listeners if a conversation is currently open!
    if (activeChatPeerUid && !options.skipReattach) {
      const shell = document.querySelector('.inbox-shell');
      const isDesktop = window.innerWidth > 680;
      if (isDesktop || (shell && shell.classList.contains('chat-open'))) {
        unreadByPeer[activeChatPeerUid] = 0;
        safeSet('st4_unread_peers', unreadByPeer);
        updateInboxUnreadBadge();
        updateActiveChatHeaderPresence();
        attachActiveChatListeners(activeChatPeerUid);
      }
    }
  }
  if (pageName === 'messageSettings') populateMessageSettingsPage();
  if (pageName === 'chatSettings') populateChatSettingsPage();
  if (pageName === 'activity') renderNotificationsPage();
  if (pageName === 'profile') renderProfile(options.uid || viewingProfileUid || (currentUser && currentUser.uid));
  if (pageName === 'peopleList') renderPeopleListPage(options);
  if (pageName === 'settings') populateSettingsPage();

  if (scrollViewport) scrollViewport.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.b-nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.page;
    if (target === 'profile' && currentUser) viewingProfileUid = currentUser.uid;
    navigateTo(target);
  });
});

document.getElementById('brandLogo').addEventListener('click', (e) => {
  e.preventDefault();
  navigateTo('feed');
});
document.getElementById('topLoginBtn').addEventListener('click', () => {
  setAuthMode('login');
  navigateTo('auth');
});
document.getElementById('openActivityPageBtn').addEventListener('click', () => navigateTo('activity'));
document.getElementById('sideSeeAllBtn').addEventListener('click', () => navigateTo('explore'));
document.getElementById('peopleListBackBtn').addEventListener('click', () => navigateTo(previousPage || 'feed'));

// Theme Switcher
function applyTheme(mode) {
  const isDark = mode === 'dark';
  document.body.classList.toggle('dark', isDark);
  document.getElementById('themeIconMoon').classList.toggle('hidden', isDark);
  document.getElementById('themeIconSun').classList.toggle('hidden', !isDark);
  safeSet('st4_theme', isDark ? 'dark' : 'light');
}
applyTheme(safeGet('st4_theme', 'light'));
document.getElementById('themeToggleBtn').addEventListener('click', () => {
  applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
});

// ==================== LIVE ONLINE & LAST SEEN ====================
async function updateMyPresence(onlineState) {
  if (!currentUser || !currentUser.uid || !currentUser.handle) return;
  const now = Date.now();
  currentUser.isOnline = onlineState;
  currentUser.lastSeenMs = now;
  safeSet('st4_current_user', currentUser);

  const idx = usersList.findIndex((u) => u.uid === currentUser.uid);
  if (idx !== -1) {
    usersList[idx].isOnline = onlineState;
    usersList[idx].lastSeenMs = now;
    safeSet('st4_users', usersList);
  }

  if (isFirebaseReady && db && auth && auth.currentUser && auth.currentUser.uid === currentUser.uid) {
    db.collection('users').doc(currentUser.uid).update({ isOnline: onlineState, lastSeenMs: now }).catch(() => {});
  }
  if (isExpressOnline) {
    expressApi(`/api/users/${encodeURIComponent(currentUser.uid)}/presence`, {
      method: 'PATCH',
      body: JSON.stringify({ isOnline: onlineState, lastSeenMs: now })
    }).catch(() => {});
  }
}

function startPresenceHeartbeat() {
  stopPresenceHeartbeat();
  if (!currentUser) return;
  updateMyPresence(true);
  presenceInterval = setInterval(() => {
    if (!document.hidden && currentUser) updateMyPresence(true);
  }, 25000);
}

function stopPresenceHeartbeat() {
  if (presenceInterval) {
    clearInterval(presenceInterval);
    presenceInterval = null;
  }
}

document.addEventListener('visibilitychange', () => {
  if (!currentUser) return;
  updateMyPresence(!document.hidden);
  if (!document.hidden && activePage === 'inbox' && activeChatPeerUid) {
    const shell = document.querySelector('.inbox-shell');
    const isDesktop = window.innerWidth > 680;
    if (isDesktop || (shell && shell.classList.contains('chat-open'))) {
      markVisibleChatMessagesSeen(activeChatPeerUid);
    }
  }
});
window.addEventListener('beforeunload', () => {
  if (currentUser) updateMyPresence(false);
});

// ==================== GLOBAL REAL-TIME DELIVERY & UNREAD BADGE ENGINE ====================
function updateInboxUnreadBadge() {
  const badge = document.getElementById('inboxUnreadBadge');
  const otherBadge = document.getElementById('chatOtherUnreadBadge');

  let total = 0;
  let otherTotal = 0;
  Object.entries(unreadByPeer).forEach(([peerId, count]) => {
    const n = Number(count) || 0;
    if (n > 0) {
      total += n;
      if (peerId !== activeChatPeerUid) otherTotal += n;
    }
  });

  if (badge) {
    if (total > 0) {
      badge.textContent = total > 99 ? '99+' : String(total);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  if (otherBadge) {
    if (otherTotal > 0) {
      otherBadge.textContent = otherTotal > 99 ? '99+' : String(otherTotal);
      otherBadge.classList.remove('hidden');
    } else {
      otherBadge.classList.add('hidden');
    }
  }
}

function startGlobalChatsListener() {
  if (unsubscribeGlobalChats) {
    unsubscribeGlobalChats();
    unsubscribeGlobalChats = null;
  }
  if (!isFirebaseReady || !db || !currentUser) return;

  // Listen to all chats where currentUser is a participant
  unsubscribeGlobalChats = db
    .collection('chats')
    .where('participants', 'array-contains', currentUser.uid)
    .onSnapshot((snap) => {
      snap.docs.forEach(async (doc) => {
        const chatId = doc.id;
        const data = doc.data() || {};
        const lastSender = data.lastSenderId;
        const lastTs = data.lastMessageTs || 0;

        if (!lastSender || lastSender === currentUser.uid) return;

        const shellEl = document.querySelector('.inbox-shell');
        const isDesktopView = window.innerWidth > 680;
        const isViewingThisChat =
          activePage === 'inbox' &&
          activeChatPeerUid === lastSender &&
          !document.hidden &&
          (isDesktopView || (shellEl && shellEl.classList.contains('chat-open')));

        // Fetch incoming messages in this chat that are still 'sent' -> mark 'delivered' (or 'seen' ONLY if actively viewing!)
        try {
          const msgSnap = await db
            .collection('chats')
            .doc(chatId)
            .collection('messages')
            .where('receiverId', '==', currentUser.uid)
            .get();

          let unreadCountForPeer = 0;
          msgSnap.forEach((mDoc) => {
            const m = mDoc.data();
            if (isViewingThisChat) {
              if (m.status !== 'seen') {
                mDoc.ref.update({ status: msgSettings.readReceipts ? 'seen' : 'delivered' }).catch(() => {});
              }
            } else {
              if (m.status === 'sent') {
                mDoc.ref.update({ status: 'delivered' }).catch(() => {});
              }
              if (m.status !== 'seen') {
                unreadCountForPeer += 1;
              }
            }
          });

          unreadByPeer[lastSender] = isViewingThisChat ? 0 : unreadCountForPeer;
          safeSet('st4_unread_peers', unreadByPeer);
          updateInboxUnreadBadge();

          // Play incoming sound if this is a brand-new message timestamp
          if (lastTs > (lastNotifiedMsgTs[chatId] || 0)) {
            if (lastNotifiedMsgTs[chatId]) {
              playMessageSound('receive');
            }
            lastNotifiedMsgTs[chatId] = lastTs;
          }

          if (activePage === 'inbox') renderInboxList();
        } catch (e) {}
      });
    });
}

// ==================== STRICT EMAIL VERIFICATION AUTH ====================
function setAuthMode(mode) {
  authMode = mode;
  pendingVerifyCreds = null;
  document.getElementById('authError').textContent = '';
  document.getElementById('authSuccess').classList.add('hidden');
  document.getElementById('emailVerifyPanel').classList.add('hidden');
  document.getElementById('authForm').classList.remove('hidden');
  document.getElementById('authTabsWrap').classList.remove('hidden');

  const isSignup = mode === 'signup';
  document.getElementById('loginTabBtn').classList.toggle('active', !isSignup);
  document.getElementById('signupTabBtn').classList.toggle('active', isSignup);
  document.getElementById('authNameWrap').classList.toggle('hidden', !isSignup);
  document.getElementById('authHandleWrap').classList.toggle('hidden', !isSignup);
  document.getElementById('authPhoneWrap').classList.toggle('hidden', !isSignup);
  document.getElementById('authSubText').textContent = isSignup ? 'Create your account' : 'Sign in to continue';
  document.getElementById('authSubmitBtn').textContent = isSignup ? 'Create Account' : 'Sign In';
}

function showEmailVerifyPanel(email, password, message = '') {
  pendingVerifyCreds = { email, password };
  document.getElementById('authForm').classList.add('hidden');
  document.getElementById('authTabsWrap').classList.add('hidden');
  document.getElementById('emailVerifyPanel').classList.remove('hidden');
  document.getElementById('verifyEmailText').innerHTML = `We sent a verification link to <strong>${escapeHtml(email)}</strong>. Open your Gmail inbox (or Spam folder), click the link, then press the button below.`;
  document.getElementById('verifyError').textContent = message;
}

document.getElementById('loginTabBtn').addEventListener('click', () => setAuthMode('login'));
document.getElementById('signupTabBtn').addEventListener('click', () => setAuthMode('signup'));
document.getElementById('backToAuthBtn').addEventListener('click', () => setAuthMode('login'));

document.getElementById('forgotPasswordBtn').addEventListener('click', async () => {
  const email = document.getElementById('authEmail').value.trim().toLowerCase();
  const errEl = document.getElementById('authError');
  const okEl = document.getElementById('authSuccess');
  errEl.textContent = '';
  okEl.classList.add('hidden');

  if (!isValidEmail(email)) {
    errEl.textContent = 'Enter your registered email address first.';
    return;
  }

  if (isFirebaseReady && auth) {
    try {
      await auth.sendPasswordResetEmail(email);
      okEl.textContent = `Password reset link sent to ${email}.`;
      okEl.classList.remove('hidden');
    } catch (err) {
      errEl.textContent = err.message || 'Could not send reset email.';
    }
  } else {
    errEl.textContent = 'Firebase is not configured yet.';
  }
});

function updateTopbarAuthUI() {
  document.getElementById('topLoginBtn').classList.toggle('hidden', Boolean(currentUser));
}

function finishSignIn(profile) {
  currentUser = { ...profile, isOnline: true, lastSeenMs: Date.now() };
  if (!usersList.some((u) => u.uid === currentUser.uid)) {
    usersList.unshift(currentUser);
    safeSet('st4_users', usersList);
  }
  safeSet('st4_current_user', currentUser);

  if (isExpressOnline) {
    expressApi(`/api/users/${encodeURIComponent(currentUser.uid)}`, {
      method: 'PUT',
      body: JSON.stringify(currentUser)
    }).catch(() => {});
  }

  updateTopbarAuthUI();
  startPresenceHeartbeat();
  startGlobalChatsListener();
  listenToMyNotifications();
  document.getElementById('authForm').reset();
  showToast(`Welcome, ${currentUser.name}`);
  navigateTo('feed');
}

document.getElementById('authForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = document.getElementById('authError');
  const okEl = document.getElementById('authSuccess');
  errEl.textContent = '';
  okEl.classList.add('hidden');

  const name = document.getElementById('authName').value.trim();
  const handle = document.getElementById('authHandle').value.trim().replace(/[^a-zA-Z0-9_]/g, '').toLowerCase();
  const countryCode = document.getElementById('authCountryCode').value;
  const rawPhone = document.getElementById('authPhone').value.trim();
  const email = document.getElementById('authEmail').value.trim().toLowerCase();
  const password = document.getElementById('authPassword').value;

  if (!isValidEmail(email)) {
    errEl.textContent = 'Please enter a valid email address.';
    return;
  }
  if (password.length < 6) {
    errEl.textContent = 'Password must be at least 6 characters.';
    return;
  }

  try {
    if (isFirebaseReady && auth) {
      if (authMode === 'signup') {
        if (!name || handle.length < 3) {
          errEl.textContent = 'Full name and username (min 3 characters) are required.';
          return;
        }
        const phoneCheck = validatePhone(countryCode, rawPhone);
        if (!phoneCheck.valid) {
          errEl.textContent = phoneCheck.message;
          return;
        }
        if (usersList.some((u) => u.handle === handle)) {
          errEl.textContent = 'This username is already taken.';
          return;
        }

        const cred = await auth.createUserWithEmailAndPassword(email, password);
        await cred.user.updateProfile({ displayName: name });
        await cred.user.sendEmailVerification();

        const profile = {
          uid: cred.user.uid,
          name,
          handle,
          email,
          countryCode,
          phone: phoneCheck.digits,
          fullPhone: phoneCheck.formatted,
          bio: '',
          location: '',
          website: '',
          avatarUrl: '',
          coverUrl: '',
          liveNote: '',
          privacy: 'public',
          followers: [],
          following: [],
          isOnline: false,
          lastSeenMs: Date.now()
        };
        await db.collection('users').doc(cred.user.uid).set(profile);
        await auth.signOut();

        showEmailVerifyPanel(email, password);
        showToast('Verification link sent to your email');
        return;
      } else {
        const cred = await auth.signInWithEmailAndPassword(email, password);
        await cred.user.reload();
        if (!cred.user.emailVerified) {
          await auth.signOut();
          showEmailVerifyPanel(email, password, 'Email not verified yet. Please click the verification link in your inbox first.');
          return;
        }
        const snap = await db.collection('users').doc(cred.user.uid).get();
        const profile = snap.exists
          ? snap.data()
          : {
              uid: cred.user.uid,
              name: cred.user.displayName || email.split('@')[0],
              handle: email.split('@')[0].replace(/[^a-z0-9_]/g, ''),
              email,
              countryCode: '+91',
              phone: '',
              fullPhone: '',
              bio: '',
              location: '',
              website: '',
              avatarUrl: '',
              coverUrl: '',
              liveNote: '',
              privacy: 'public',
              followers: [],
              following: []
            };
        finishSignIn(profile);
      }
    } else {
      errEl.textContent = 'Please configure Firebase keys in firebase-config.js.';
    }
  } catch (err) {
    errEl.textContent = err.message || 'Authentication failed.';
  }
});

document.getElementById('checkVerifiedBtn').addEventListener('click', async () => {
  if (!pendingVerifyCreds || !isFirebaseReady || !auth) return;
  const errEl = document.getElementById('verifyError');
  errEl.textContent = '';

  try {
    const cred = await auth.signInWithEmailAndPassword(pendingVerifyCreds.email, pendingVerifyCreds.password);
    await cred.user.reload();
    if (!cred.user.emailVerified) {
      await auth.signOut();
      errEl.textContent = 'Still not verified. Click the link in your Gmail inbox/spam folder and try again.';
      return;
    }
    const snap = await db.collection('users').doc(cred.user.uid).get();
    const profile = snap.exists ? snap.data() : {
      uid: cred.user.uid,
      name: cred.user.displayName || pendingVerifyCreds.email.split('@')[0],
      handle: pendingVerifyCreds.email.split('@')[0],
      email: pendingVerifyCreds.email,
      followers: [],
      following: []
    };
    pendingVerifyCreds = null;
    finishSignIn(profile);
  } catch (err) {
    errEl.textContent = err.message || 'Verification check failed.';
  }
});

document.getElementById('resendVerifyBtn').addEventListener('click', async () => {
  if (!pendingVerifyCreds || !isFirebaseReady || !auth) return;
  const errEl = document.getElementById('verifyError');
  errEl.textContent = '';
  try {
    const cred = await auth.signInWithEmailAndPassword(pendingVerifyCreds.email, pendingVerifyCreds.password);
    await cred.user.sendEmailVerification();
    await auth.signOut();
    showToast('Verification email resent');
  } catch (err) {
    errEl.textContent = err.message || 'Please wait a moment before resending.';
  }
});

// ==================== NOTIFICATIONS (LIKES, COMMENTS, FOLLOWS ONLY — NO MESSAGES) ====================
async function sendNotification({ toUid, type, text, postId = '' }) {
  if (!currentUser || !toUid || toUid === currentUser.uid || type === 'message') return;
  const notif = {
    id: 'n_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
    toUid,
    fromUid: currentUser.uid,
    fromName: currentUser.name,
    type,
    text,
    postId,
    read: false,
    time: formatClockTime(),
    ts: Date.now()
  };

  if (isFirebaseReady && db) {
    db.collection('notifications').doc(notif.id).set(notif).catch(() => {});
  }
}

function updateNotificationBadge() {
  const badge = document.getElementById('activityBadge');
  const unread = notificationsList.filter((n) => !n.read && n.type !== 'message').length;
  if (unread > 0) {
    badge.textContent = unread;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function listenToMyNotifications() {
  if (unsubscribeNotifications) {
    unsubscribeNotifications();
    unsubscribeNotifications = null;
  }
  if (!isFirebaseReady || !db || !currentUser) return;

  unsubscribeNotifications = db
    .collection('notifications')
    .where('toUid', '==', currentUser.uid)
    .onSnapshot((snap) => {
      notificationsList = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .filter((n) => n.type !== 'message')
        .sort((a, b) => (b.ts || 0) - (a.ts || 0));
      safeSet('st4_notifications', notificationsList);
      updateNotificationBadge();
      if (activePage === 'activity') renderNotificationsPage();
    });
}

function renderNotificationsPage() {
  const list = document.getElementById('activityList');
  const filtered = notificationsList.filter((n) => n.type !== 'message');
  if (!filtered.length) {
    list.innerHTML = '<p class="muted-text">No notifications yet.</p>';
    return;
  }

  list.innerHTML = filtered
    .map((n) => {
      const sender = usersList.find((u) => u.uid === n.fromUid) || { name: n.fromName };
      return `
        <button type="button" class="activity-row ${n.read ? '' : 'unread'}" data-notif-id="${n.id}">
          <div class="activity-left">
            <span class="avatar sm">${renderAvatarContent(sender)}</span>
            <div>
              <strong>${escapeHtml(n.fromName)}</strong>
              <span> ${escapeHtml(n.text)}</span>
            </div>
          </div>
          <small class="muted-text">${escapeHtml(n.time || '')}</small>
        </button>
      `;
    })
    .join('');
}

document.getElementById('activityList').addEventListener('click', (e) => {
  const row = e.target.closest('[data-notif-id]');
  if (!row) return;
  const notif = notificationsList.find((n) => n.id === row.dataset.notifId);
  if (!notif) return;

  notif.read = true;
  safeSet('st4_notifications', notificationsList);
  updateNotificationBadge();
  if (isFirebaseReady && db) {
    db.collection('notifications').doc(notif.id).update({ read: true }).catch(() => {});
  }

  if (notif.type === 'follow') {
    viewingProfileUid = notif.fromUid;
    navigateTo('profile', { uid: notif.fromUid });
  } else {
    viewingProfileUid = currentUser.uid;
    navigateTo('profile', { uid: currentUser.uid });
  }
});

document.getElementById('clearActivityBtn').addEventListener('click', () => {
  notificationsList.forEach((n) => {
    if (!n.read) {
      n.read = true;
      if (isFirebaseReady && db) {
        db.collection('notifications').doc(n.id).update({ read: true }).catch(() => {});
      }
    }
  });
  safeSet('st4_notifications', notificationsList);
  updateNotificationBadge();
  renderNotificationsPage();
  showToast('All notifications marked read');
});

// ==================== FEED, POSTS & UPGRADED COMMENTS ====================
function buildCommentHtml(post, c) {
  const isCommentOwner = currentUser && currentUser.uid === c.authorId;
  const isPostOwner = currentUser && currentUser.uid === post.authorId;
  const cLikes = Array.isArray(c.likes) ? c.likes : [];
  const likedByMe = currentUser && cLikes.includes(currentUser.uid);
  const reactions = c.reactions || {};
  const menuKey = `${post.id}|${c.id}`;
  const isMenuOpen = openCommentMenuKey === menuKey;

  const activeReacts = Object.entries(reactions)
    .filter(([, arr]) => Array.isArray(arr) && arr.length > 0)
    .map(([em, arr]) => `<span class="c-pill-badge">${em} ${arr.length}</span>`)
    .join('');

  const menuReactBtns = COMMENT_REACTIONS.map(
    (em) => `<button type="button" class="menu-react-btn" data-c-react="${post.id}|${c.id}|${em}">${em}</button>`
  ).join('');

  return `
    <div class="comment-item">
      <div class="comment-head-row">
        <div class="comment-top-line">
          <strong data-open-profile="${c.authorId}">${escapeHtml(c.authorName)}</strong>
          ${c.replyToName ? `<span class="c-reply-pill">@${escapeHtml(c.replyToName)}</span>` : ''}
          <span>${escapeHtml(c.text)}</span>
        </div>
        <div class="c-menu-wrap">
          <button type="button" class="c-dots-btn" data-c-menu="${menuKey}" title="Comment options" aria-label="Comment options">${ICONS.dots}</button>
          ${
            isMenuOpen
              ? `<div class="c-menu-pop">
                   <div class="menu-react-strip">${menuReactBtns}</div>
                   <button type="button" class="menu-act-btn" data-c-like="${menuKey}">${likedByMe ? 'Unlike' : 'Like'}</button>
                   <button type="button" class="menu-act-btn" data-c-reply="${post.id}|${escapeHtml(c.authorName)}">Reply</button>
                   ${isCommentOwner ? `<button type="button" class="menu-act-btn" data-c-edit="${menuKey}">Edit</button>` : ''}
                   ${(isCommentOwner || isPostOwner) ? `<button type="button" class="menu-act-btn danger" data-c-delete="${menuKey}">Delete</button>` : ''}
                 </div>`
              : ''
          }
        </div>
      </div>
      ${
        cLikes.length || activeReacts
          ? `<div class="comment-summary-row">
               ${cLikes.length ? `<span class="c-pill-badge">❤ ${cLikes.length}</span>` : ''}
               ${activeReacts}
             </div>`
          : ''
      }
    </div>
  `;
}

function buildPostCardHtml(post) {
  const authorObj = usersList.find((u) => u.uid === post.authorId) || {
    uid: post.authorId,
    name: post.authorName,
    handle: post.authorHandle,
    avatarUrl: post.authorAvatar || ''
  };
  const isOwner = currentUser && currentUser.uid === post.authorId;
  const likesArr = Array.isArray(post.likes) ? post.likes : [];
  const isLiked = currentUser && likesArr.includes(currentUser.uid);
  const isSaved = savedPostIds.includes(post.id);
  const comments = post.comments || [];
  const online = isUserOnline(authorObj);

  let mediaHtml = '';
  const mediaSrc = post.mediaUrl || post.imageUrl || '';
  if (mediaSrc) {
    if (post.mediaType === 'video' || isVideoUrl(mediaSrc)) {
      mediaHtml = `<video src="${mediaSrc}" controls playsinline class="post-video"></video>`;
    } else {
      mediaHtml = `<img src="${mediaSrc}" alt="Post" class="post-media" loading="lazy" />`;
    }
  }

  return `
    <article class="post-card" data-post-id="${post.id}">
      <div class="post-head">
        <div class="post-author-wrap" data-open-profile="${post.authorId}">
          <div class="avatar-presence-wrap">
            <span class="avatar md">${renderAvatarContent(authorObj)}</span>
            <span class="presence-dot ${online ? 'online' : ''}"></span>
          </div>
          <div class="post-author-meta">
            <strong>
              ${escapeHtml(authorObj.name)}
              ${post.branch ? `<span class="post-branch-tag">${escapeHtml(post.branch)}</span>` : ''}
            </strong>
            <small>@${escapeHtml(authorObj.handle)}${post.location ? ' • ' + escapeHtml(post.location) : ''} • ${escapeHtml(post.createdAtText || '')}</small>
          </div>
        </div>
        <div class="post-head-right">
          ${
            isOwner
              ? `<button type="button" class="btn btn-outline btn-xs" data-edit-post="${post.id}">Edit</button>
                 <button type="button" class="btn btn-danger btn-xs" data-delete-post="${post.id}">Delete</button>`
              : `<button type="button" class="btn btn-outline btn-xs" data-msg-user="${post.authorId}">Message</button>`
          }
        </div>
      </div>

      ${mediaHtml}

      <div class="post-body">
        <div class="post-actions-bar">
          <div class="post-actions-left">
            <button type="button" class="action-svg-btn ${isLiked ? 'liked' : ''}" data-like-post="${post.id}">
              ${ICONS.heart} <span>${likesArr.length}</span>
            </button>
            <button type="button" class="action-svg-btn" data-focus-comment="${post.id}">
              ${ICONS.comment} <span>${comments.length}</span>
            </button>
            <button type="button" class="action-svg-btn" data-share-post="${post.id}" title="Share Post">
              ${ICONS.share}
            </button>
          </div>
          <button type="button" class="action-svg-btn ${isSaved ? 'saved' : ''}" data-save-post="${post.id}" title="Save">
            ${ICONS.bookmark}
          </button>
        </div>

        ${
          likesArr.length > 0
            ? `<button type="button" class="likes-summary-btn" data-view-likes="${post.id}">
                 Liked by ${likesArr.length} ${likesArr.length === 1 ? 'person' : 'people'} — View
               </button>`
            : ''
        }

        <p class="post-caption">
          <strong data-open-profile="${post.authorId}">@${escapeHtml(authorObj.handle)}</strong>
          ${highlightHashtags(post.caption)}
        </p>

        <div class="comments-box">
          ${comments.map((c) => buildCommentHtml(post, c)).join('')}

          <form class="comment-form" data-comment-form="${post.id}">
            <input type="text" placeholder="Add a comment..." required />
            <button type="submit" class="comment-send-btn" title="Send Comment" aria-label="Send Comment">${ICONS.send}</button>
          </form>
        </div>
      </div>
    </article>
  `;
}

function renderFeed() {
  // Respect Mutual Follow privacy on Feed as well
  let list = [...postsList]
    .filter((p) => {
      const author = usersList.find((u) => u.uid === p.authorId);
      return !author || canViewFullProfile(author);
    })
    .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));

  if (activeBranch !== 'All') {
    list = list.filter((p) => (p.branch || 'General') === activeBranch);
  }
  if (activeFeedFilter === 'following' && currentUser) {
    const followingIds = currentUser.following || [];
    list = list.filter((p) => followingIds.includes(p.authorId) || p.authorId === currentUser.uid);
  } else if (activeFeedFilter === 'saved') {
    list = list.filter((p) => savedPostIds.includes(p.id));
  }

  const container = document.getElementById('postsList');
  if (!list.length) {
    container.innerHTML = `
      <div class="card empty-state-card">
        <div class="empty-svg-circle">${ICONS.plus}</div>
        <h3>No Posts Yet</h3>
        <p class="muted-text">Share a photo, video, or update with your network.</p>
        <button type="button" class="btn btn-primary btn-sm" id="emptyCreatePostBtn">Create Post</button>
      </div>
    `;
    const btn = document.getElementById('emptyCreatePostBtn');
    if (btn) btn.addEventListener('click', () => navigateTo('create'));
  } else {
    container.innerHTML = list.map(buildPostCardHtml).join('');
  }

  renderSidebar();
}

document.querySelectorAll('[data-feed-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeFeedFilter = btn.dataset.feedFilter;
    document.querySelectorAll('[data-feed-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderFeed();
  });
});

document.getElementById('branchFilterChips').addEventListener('click', (e) => {
  const chip = e.target.closest('[data-branch]');
  if (!chip) return;
  activeBranch = chip.dataset.branch;
  document.querySelectorAll('[data-branch]').forEach((c) => c.classList.remove('active'));
  chip.classList.add('active');
  renderFeed();
});

function renderSidebar() {
  const sideCard = document.getElementById('sideAccountCard');
  if (currentUser) {
    sideCard.innerHTML = `
      <div class="person-row">
        <div class="person-row-left" data-open-profile="${currentUser.uid}">
          <div class="avatar-presence-wrap">
            <span class="avatar md">${renderAvatarContent(currentUser)}</span>
            <span class="presence-dot online"></span>
          </div>
          <div>
            <strong>${escapeHtml(currentUser.name)}</strong>
            <small>@${escapeHtml(currentUser.handle)}</small>
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-xs" id="sideSettingsLink">Edit</button>
      </div>
    `;
    document.getElementById('sideSettingsLink').addEventListener('click', () => navigateTo('settings'));
  } else {
    sideCard.innerHTML = `
      <h3 style="margin-bottom:6px;">Social Tree</h3>
      <p class="muted-text" style="margin-bottom:12px;">Sign in to share posts and message friends.</p>
      <button type="button" class="btn btn-primary full-btn btn-sm" id="sideSignInBtn">Sign In</button>
    `;
    document.getElementById('sideSignInBtn').addEventListener('click', () => navigateTo('auth'));
  }

  const others = usersList.filter((u) => !currentUser || u.uid !== currentUser.uid).slice(0, 5);
  const membersEl = document.getElementById('activeMembersList');
  if (!others.length) {
    membersEl.innerHTML = '<p class="muted-text">No other users yet.</p>';
  } else {
    membersEl.innerHTML = others
      .map((u) => {
        const online = isUserOnline(u);
        return `
          <div class="person-row">
            <div class="person-row-left" data-open-profile="${u.uid}">
              <div class="avatar-presence-wrap">
                <span class="avatar sm">${renderAvatarContent(u)}</span>
                <span class="presence-dot ${online ? 'online' : ''}"></span>
              </div>
              <div>
                <strong>${escapeHtml(u.name)}</strong>
                <small>${online ? 'Online' : '@' + escapeHtml(u.handle)}</small>
              </div>
            </div>
            <button type="button" class="btn ${isFollowing(u.uid) ? 'btn-outline' : 'btn-primary'} btn-xs" data-follow-uid="${u.uid}">
              ${isFollowing(u.uid) ? 'Following' : 'Follow'}
            </button>
          </div>
        `;
      })
      .join('');
  }
}

document.getElementById('sideAccountCard').addEventListener('click', (e) => {
  const p = e.target.closest('[data-open-profile]');
  if (p) {
    viewingProfileUid = p.dataset.openProfile;
    navigateTo('profile', { uid: viewingProfileUid });
  }
});

document.getElementById('activeMembersList').addEventListener('click', (e) => {
  const f = e.target.closest('[data-follow-uid]');
  if (f) return toggleFollow(f.dataset.followUid);
  const p = e.target.closest('[data-open-profile]');
  if (p) {
    viewingProfileUid = p.dataset.openProfile;
    navigateTo('profile', { uid: viewingProfileUid });
  }
});

// ==================== CREATE / EDIT POST PAGE ====================
const postMediaDropzone = document.getElementById('postMediaDropzone');
const postMediaFile = document.getElementById('postMediaFile');
const postMediaPreviewWrap = document.getElementById('postMediaPreviewWrap');
const postMediaPreviewBox = document.getElementById('postMediaPreviewBox');

function showPostMediaPreview() {
  if (!pendingPostMedia || !pendingPostMedia.dataUrl) {
    postMediaPreviewWrap.classList.add('hidden');
    postMediaPreviewBox.innerHTML = '';
    return;
  }
  postMediaPreviewWrap.classList.remove('hidden');
  if (pendingPostMedia.type === 'video') {
    postMediaPreviewBox.innerHTML = `<video src="${pendingPostMedia.dataUrl}" controls playsinline></video>`;
  } else {
    postMediaPreviewBox.innerHTML = `<img src="${pendingPostMedia.dataUrl}" alt="Preview" />`;
  }
}

function prepareCreatePage(postToEdit) {
  const existingMedia = postToEdit ? (postToEdit.mediaUrl || postToEdit.imageUrl || '') : '';
  pendingPostMedia = existingMedia
    ? { type: (postToEdit.mediaType || (isVideoUrl(existingMedia) ? 'video' : 'image')), dataUrl: existingMedia }
    : null;

  document.getElementById('editPostId').value = postToEdit ? postToEdit.id : '';
  document.getElementById('createPageTitle').textContent = postToEdit ? 'Edit Post' : 'New Post';
  document.getElementById('postSubmitBtn').textContent = postToEdit ? 'Save Changes' : 'Publish';
  document.getElementById('postCaption').value = postToEdit ? postToEdit.caption : '';
  document.getElementById('postBranch').value = postToEdit ? postToEdit.branch || 'General' : 'General';
  document.getElementById('postLocation').value = postToEdit ? postToEdit.location || '' : '';
  document.getElementById('postMediaUrl').value = existingMedia.startsWith('http') ? existingMedia : '';
  postMediaFile.value = '';
  showPostMediaPreview();
}

postMediaDropzone.addEventListener('click', () => postMediaFile.click());

postMediaFile.addEventListener('change', async () => {
  const file = postMediaFile.files[0];
  if (!file) return;

  try {
    if (file.type.startsWith('video/')) {
      if (file.size > 900 * 1024) {
        showToast('Video clip must be under 900 KB for direct upload, or paste a video URL below.');
        postMediaFile.value = '';
        return;
      }
      const dataUrl = await readFileAsDataUrl(file);
      pendingPostMedia = { type: 'video', dataUrl };
    } else {
      const dataUrl = await compressImageFile(file, 1280, 0.8);
      pendingPostMedia = { type: 'image', dataUrl };
    }
    document.getElementById('postMediaUrl').value = '';
    showPostMediaPreview();
  } catch (err) {
    showToast(err.message);
  }
});

document.getElementById('removePostMediaBtn').addEventListener('click', () => {
  pendingPostMedia = null;
  postMediaFile.value = '';
  showPostMediaPreview();
});

document.getElementById('cancelCreateBtn').addEventListener('click', () => navigateTo('feed'));

document.getElementById('postForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!currentUser) return navigateTo('auth');

  const editId = document.getElementById('editPostId').value;
  const caption = document.getElementById('postCaption').value.trim();
  const branch = document.getElementById('postBranch').value;
  const location = document.getElementById('postLocation').value.trim();
  const pastedUrl = document.getElementById('postMediaUrl').value.trim();

  const mediaUrl = pendingPostMedia ? pendingPostMedia.dataUrl : pastedUrl;
  const mediaType = pendingPostMedia
    ? pendingPostMedia.type
    : (isVideoUrl(pastedUrl) ? 'video' : (pastedUrl ? 'image' : ''));

  if (!caption) {
    showToast('Please write a caption');
    return;
  }

  if (editId) {
    const idx = postsList.findIndex((p) => p.id === editId);
    if (idx !== -1) {
      postsList[idx] = { ...postsList[idx], caption, branch, location, mediaUrl, mediaType, imageUrl: mediaType === 'image' ? mediaUrl : '' };
      safeSet('st4_posts', postsList);
      if (isFirebaseReady && db) {
        db.collection('posts').doc(editId).set({ caption, branch, location, mediaUrl, mediaType }, { merge: true }).catch(() => {});
      }
    }
    showToast('Post updated');
  } else {
    const newPost = {
      id: 'p_' + Date.now(),
      authorId: currentUser.uid,
      authorName: currentUser.name,
      authorHandle: currentUser.handle,
      authorAvatar: currentUser.avatarUrl || '',
      branch,
      location,
      caption,
      mediaUrl,
      mediaType,
      imageUrl: mediaType === 'image' ? mediaUrl : '',
      likes: [],
      comments: [],
      createdAtText: formatClockTime(),
      createdAtMs: Date.now()
    };

    postsList.unshift(newPost);
    safeSet('st4_posts', postsList);

    if (isFirebaseReady && db) {
      db.collection('posts').doc(newPost.id).set(newPost).catch(() => {});
    }
    if (isExpressOnline) {
      expressApi('/api/posts', { method: 'POST', body: JSON.stringify(newPost) }).catch(() => {});
    }
    showToast('Post published');
  }

  e.target.reset();
  pendingPostMedia = null;
  navigateTo('feed');
});

// ==================== POST & COMMENT INTERACTIONS (INCLUDING NATIVE SHARE) ====================
function persistPostComments(post) {
  openCommentMenuKey = null;
  safeSet('st4_posts', postsList);
  if (isFirebaseReady && db) {
    db.collection('posts').doc(post.id).set({ comments: post.comments }, { merge: true }).catch(() => {});
  }
  if (activePage === 'profile') renderProfile(viewingProfileUid);
  else renderFeed();
}

async function handlePostAreaClick(e) {
  const openProf = e.target.closest('[data-open-profile]');
  if (openProf) {
    viewingProfileUid = openProf.dataset.openProfile;
    navigateTo('profile', { uid: viewingProfileUid });
    return;
  }

  // Comment 3-Dots Submenu Toggle
  const cMenuBtn = e.target.closest('[data-c-menu]');
  if (cMenuBtn) {
    e.stopPropagation();
    const key = cMenuBtn.dataset.cMenu;
    openCommentMenuKey = openCommentMenuKey === key ? null : key;
    if (activePage === 'profile') renderProfile(viewingProfileUid);
    else renderFeed();
    return;
  }

  // Comment Reply
  const cReplyBtn = e.target.closest('[data-c-reply]');
  if (cReplyBtn) {
    if (!currentUser) return navigateTo('auth');
    const [postId, authorName] = cReplyBtn.dataset.cReply.split('|');
    openCommentMenuKey = null;
    commentReplyTargets[postId] = authorName;
    if (activePage === 'profile') renderProfile(viewingProfileUid);
    else renderFeed();
    const form = document.querySelector(`[data-comment-form="${postId}"]`);
    if (form) {
      const inp = form.querySelector('input');
      if (inp) {
        inp.placeholder = `Replying to ${authorName}...`;
        inp.focus();
      }
    }
    return;
  }

  // Comment Like
  const cLikeBtn = e.target.closest('[data-c-like]');
  if (cLikeBtn) {
    if (!currentUser) return navigateTo('auth');
    const [postId, commentId] = cLikeBtn.dataset.cLike.split('|');
    const post = postsList.find((p) => p.id === postId);
    const comment = post && (post.comments || []).find((c) => c.id === commentId);
    if (!comment) return;
    comment.likes = Array.isArray(comment.likes) ? comment.likes : [];
    if (comment.likes.includes(currentUser.uid)) {
      comment.likes = comment.likes.filter((id) => id !== currentUser.uid);
    } else {
      comment.likes.push(currentUser.uid);
    }
    persistPostComments(post);
    return;
  }

  // Comment Reaction
  const cReactBtn = e.target.closest('[data-c-react]');
  if (cReactBtn) {
    if (!currentUser) return navigateTo('auth');
    const [postId, commentId, emoji] = cReactBtn.dataset.cReact.split('|');
    const post = postsList.find((p) => p.id === postId);
    const comment = post && (post.comments || []).find((c) => c.id === commentId);
    if (!comment) return;
    comment.reactions = comment.reactions || {};
    comment.reactions[emoji] = Array.isArray(comment.reactions[emoji]) ? comment.reactions[emoji] : [];
    if (comment.reactions[emoji].includes(currentUser.uid)) {
      comment.reactions[emoji] = comment.reactions[emoji].filter((id) => id !== currentUser.uid);
    } else {
      comment.reactions[emoji].push(currentUser.uid);
    }
    persistPostComments(post);
    return;
  }

  // Comment Edit (Comment author only)
  const cEditBtn = e.target.closest('[data-c-edit]');
  if (cEditBtn) {
    if (!currentUser) return;
    const [postId, commentId] = cEditBtn.dataset.cEdit.split('|');
    const post = postsList.find((p) => p.id === postId);
    const comment = post && (post.comments || []).find((c) => c.id === commentId);
    if (!comment || comment.authorId !== currentUser.uid) return;
    const updated = window.prompt('Edit your comment:', comment.text);
    if (updated === null || !updated.trim()) return;
    comment.text = updated.trim();
    persistPostComments(post);
    showToast('Comment updated');
    return;
  }

  // Comment Delete (Comment author OR Post owner)
  const cDelBtn = e.target.closest('[data-c-delete]');
  if (cDelBtn) {
    if (!currentUser) return;
    const [postId, commentId] = cDelBtn.dataset.cDelete.split('|');
    const post = postsList.find((p) => p.id === postId);
    const comment = post && (post.comments || []).find((c) => c.id === commentId);
    if (!comment) return;
    if (comment.authorId !== currentUser.uid && post.authorId !== currentUser.uid) return;
    if (!window.confirm('Delete this comment?')) return;
    post.comments = post.comments.filter((c) => c.id !== commentId);
    persistPostComments(post);
    showToast('Comment deleted');
    return;
  }

  const viewLikesBtn = e.target.closest('[data-view-likes]');
  if (viewLikesBtn) {
    const post = postsList.find((p) => p.id === viewLikesBtn.dataset.viewLikes);
    if (post) {
      navigateTo('peopleList', {
        title: 'Liked by',
        subtitle: `${(post.likes || []).length} people liked this post`,
        uids: post.likes || []
      });
    }
    return;
  }

  const msgBtn = e.target.closest('[data-msg-user]');
  if (msgBtn) {
    if (!currentUser) return navigateTo('auth');
    openChatWithUser(msgBtn.dataset.msgUser);
    return;
  }

  const likeBtn = e.target.closest('[data-like-post]');
  if (likeBtn) {
    if (!currentUser) return navigateTo('auth');
    const postId = likeBtn.dataset.likePost;
    const post = postsList.find((p) => p.id === postId);
    if (!post) return;
    post.likes = post.likes || [];
    if (post.likes.includes(currentUser.uid)) {
      post.likes = post.likes.filter((id) => id !== currentUser.uid);
    } else {
      post.likes.push(currentUser.uid);
      sendNotification({ toUid: post.authorId, type: 'like', text: 'liked your post', postId });
    }
    safeSet('st4_posts', postsList);
    if (isFirebaseReady && db) {
      db.collection('posts').doc(postId).set({ likes: post.likes }, { merge: true }).catch(() => {});
    }
    if (activePage === 'profile') renderProfile(viewingProfileUid);
    else renderFeed();
    return;
  }

  const saveBtn = e.target.closest('[data-save-post]');
  if (saveBtn) {
    const postId = saveBtn.dataset.savePost;
    if (savedPostIds.includes(postId)) {
      savedPostIds = savedPostIds.filter((id) => id !== postId);
      showToast('Removed from Saved');
    } else {
      savedPostIds.push(postId);
      showToast('Post saved');
    }
    safeSet('st4_saved', savedPostIds);
    if (activePage === 'profile') renderProfile(viewingProfileUid);
    else renderFeed();
    return;
  }

  // Native Web Share API (Opens WhatsApp, Telegram, Instagram, etc. directly!)
  const shareBtn = e.target.closest('[data-share-post]');
  if (shareBtn) {
    const post = postsList.find((p) => p.id === shareBtn.dataset.sharePost);
    const shareData = {
      title: `Post by ${post ? post.authorName : 'Social Tree'}`,
      text: post ? `${post.authorName}: "${post.caption}"` : 'Check out Social Tree!',
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {}
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`).catch(() => {});
      showToast('Post link copied');
    }
    return;
  }

  const editBtn = e.target.closest('[data-edit-post]');
  if (editBtn) {
    const post = postsList.find((p) => p.id === editBtn.dataset.editPost);
    if (post) navigateTo('create', { editPost: post });
    return;
  }

  const delBtn = e.target.closest('[data-delete-post]');
  if (delBtn) {
    if (!window.confirm('Delete this post?')) return;
    const postId = delBtn.dataset.deletePost;
    postsList = postsList.filter((p) => p.id !== postId);
    safeSet('st4_posts', postsList);
    if (isFirebaseReady && db) {
      db.collection('posts').doc(postId).delete().catch(() => {});
    }
    showToast('Post deleted');
    if (activePage === 'profile') renderProfile(viewingProfileUid);
    else renderFeed();
  }
}

async function handleCommentSubmit(e) {
  const form = e.target.closest('[data-comment-form]');
  if (!form) return;
  e.preventDefault();
  if (!currentUser) return navigateTo('auth');

  const postId = form.dataset.commentForm;
  const input = form.querySelector('input');
  const text = input.value.trim();
  if (!text) return;

  const post = postsList.find((p) => p.id === postId);
  if (!post) return;

  post.comments = post.comments || [];
  const replyToName = commentReplyTargets[postId] || '';
  delete commentReplyTargets[postId];
  post.comments.push({
    id: 'c_' + Date.now(),
    authorId: currentUser.uid,
    authorName: currentUser.name,
    replyToName,
    text,
    likes: [],
    reactions: {}
  });
  sendNotification({ toUid: post.authorId, type: 'comment', text: `commented: "${text.slice(0, 40)}"`, postId });
  input.value = '';
  persistPostComments(post);
}

document.getElementById('postsList').addEventListener('click', handlePostAreaClick);
document.getElementById('postsList').addEventListener('submit', handleCommentSubmit);
document.getElementById('profPostsList').addEventListener('click', handlePostAreaClick);
document.getElementById('profPostsList').addEventListener('submit', handleCommentSubmit);

// ==================== FOLLOW / UNFOLLOW & PEOPLE LIST ====================
async function toggleFollow(targetUid) {
  if (!currentUser) return navigateTo('auth');
  if (targetUid === currentUser.uid) return;

  const targetUser = usersList.find((u) => u.uid === targetUid);
  if (!targetUser) return;

  currentUser.following = currentUser.following || [];
  targetUser.followers = targetUser.followers || [];

  if (currentUser.following.includes(targetUid)) {
    currentUser.following = currentUser.following.filter((id) => id !== targetUid);
    targetUser.followers = targetUser.followers.filter((id) => id !== currentUser.uid);
    showToast(`Unfollowed ${targetUser.name}`);
  } else {
    currentUser.following.push(targetUid);
    if (!targetUser.followers.includes(currentUser.uid)) targetUser.followers.push(currentUser.uid);
    sendNotification({ toUid: targetUid, type: 'follow', text: 'started following you' });
    showToast(`Following ${targetUser.name}`);
  }

  const meIdx = usersList.findIndex((u) => u.uid === currentUser.uid);
  if (meIdx !== -1) usersList[meIdx] = { ...usersList[meIdx], following: currentUser.following };

  safeSet('st4_current_user', currentUser);
  safeSet('st4_users', usersList);

  if (isFirebaseReady && db) {
    db.collection('users').doc(currentUser.uid).update({ following: currentUser.following }).catch(() => {});
    db.collection('users').doc(targetUid).update({ followers: targetUser.followers }).catch(() => {});
  }

  if (activePage === 'feed') renderSidebar();
  if (activePage === 'explore') renderExplore();
  if (activePage === 'profile') renderProfile(viewingProfileUid);
}

function renderPeopleListPage({ title = 'People', subtitle = '', uids = [] } = {}) {
  document.getElementById('peopleListTitle').textContent = title;
  document.getElementById('peopleListSub').textContent = subtitle;

  const container = document.getElementById('peopleListContainer');
  const matched = uids.map((id) => usersList.find((u) => u.uid === id)).filter(Boolean);

  if (!matched.length) {
    container.innerHTML = '<p class="muted-text">No users to show.</p>';
    return;
  }

  container.innerHTML = matched
    .map((u) => {
      const isMe = currentUser && currentUser.uid === u.uid;
      const online = isUserOnline(u);
      return `
        <div class="person-row">
          <div class="person-row-left" data-open-profile="${u.uid}">
            <div class="avatar-presence-wrap">
              <span class="avatar md">${renderAvatarContent(u)}</span>
              <span class="presence-dot ${online ? 'online' : ''}"></span>
            </div>
            <div>
              <strong>${escapeHtml(u.name)}</strong>
              <small>@${escapeHtml(u.handle)} • ${formatPresenceText(u)}</small>
            </div>
          </div>
          ${
            isMe
              ? '<span class="handle-badge">You</span>'
              : `<button type="button" class="btn ${isFollowing(u.uid) ? 'btn-outline' : 'btn-primary'} btn-xs" data-follow-uid="${u.uid}">
                   ${isFollowing(u.uid) ? 'Following' : 'Follow'}
                 </button>`
          }
        </div>
      `;
    })
    .join('');
}

document.getElementById('peopleListContainer').addEventListener('click', (e) => {
  const f = e.target.closest('[data-follow-uid]');
  if (f) {
    toggleFollow(f.dataset.followUid);
    f.textContent = isFollowing(f.dataset.followUid) ? 'Following' : 'Follow';
    f.className = `btn ${isFollowing(f.dataset.followUid) ? 'btn-outline' : 'btn-primary'} btn-xs`;
    return;
  }
  const p = e.target.closest('[data-open-profile]');
  if (p) {
    viewingProfileUid = p.dataset.openProfile;
    navigateTo('profile', { uid: viewingProfileUid });
  }
});

// ==================== EXPLORE ====================
document.getElementById('exploreSearchInput').addEventListener('input', (e) => {
  exploreSearch = e.target.value.trim().toLowerCase();
  renderExplore();
});

function renderExplore() {
  let people = usersList.filter((u) => !currentUser || u.uid !== currentUser.uid);
  if (exploreSearch) {
    people = people.filter(
      (u) => u.name.toLowerCase().includes(exploreSearch) || u.handle.toLowerCase().includes(exploreSearch)
    );
  }

  document.getElementById('membersCountLabel').textContent = `${people.length}`;
  const peopleGrid = document.getElementById('explorePeopleGrid');

  if (!people.length) {
    peopleGrid.innerHTML = '<p class="muted-text" style="grid-column:1/-1;">No matching users found.</p>';
  } else {
    peopleGrid.innerHTML = people
      .map((u) => {
        const online = isUserOnline(u);
        return `
          <div class="person-card">
            <div class="avatar-presence-wrap" style="cursor:pointer;" data-open-profile="${u.uid}">
              <span class="avatar lg">${renderAvatarContent(u)}</span>
              <span class="presence-dot ${online ? 'online' : ''}"></span>
            </div>
            <strong style="cursor:pointer;" data-open-profile="${u.uid}">${escapeHtml(u.name)}</strong>
            <small class="muted-text">@${escapeHtml(u.handle)}</small>
            <small class="peer-status ${online ? 'online' : ''}">${formatPresenceText(u)}</small>
            <div style="display:flex;gap:8px;margin-top:8px;">
              <button type="button" class="btn ${isFollowing(u.uid) ? 'btn-outline' : 'btn-primary'} btn-xs" data-follow-uid="${u.uid}">
                ${isFollowing(u.uid) ? 'Following' : 'Follow'}
              </button>
              <button type="button" class="btn btn-outline btn-xs" data-msg-user="${u.uid}">Message</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  let mediaPosts = postsList.filter((p) => {
    const author = usersList.find((u) => u.uid === p.authorId);
    return (p.mediaUrl || p.imageUrl) && (!author || canViewFullProfile(author));
  });
  if (exploreSearch) {
    mediaPosts = mediaPosts.filter(
      (p) => p.caption.toLowerCase().includes(exploreSearch) || p.authorHandle.toLowerCase().includes(exploreSearch)
    );
  }
  document.getElementById('galleryCountLabel').textContent = `${mediaPosts.length}`;
  const gallery = document.getElementById('explorePostsGrid');

  if (!mediaPosts.length) {
    gallery.innerHTML = '<p class="muted-text" style="grid-column:1/-1;">No media posts yet.</p>';
  } else {
    gallery.innerHTML = mediaPosts
      .map((p) => {
        const src = p.mediaUrl || p.imageUrl;
        const tileMedia = (p.mediaType === 'video' || isVideoUrl(src))
          ? `<video src="${src}" muted playsinline></video>`
          : `<img src="${src}" alt="${escapeHtml(p.authorName)}" loading="lazy" />`;
        return `
          <div class="explore-tile" data-open-profile="${p.authorId}">
            ${tileMedia}
            <div class="explore-tile-overlay">
              <span>@${escapeHtml(p.authorHandle)}</span>
              <span>${(p.likes || []).length} likes</span>
            </div>
          </div>
        `;
      })
      .join('');
  }
}

document.getElementById('explorePage').addEventListener('click', (e) => {
  const f = e.target.closest('[data-follow-uid]');
  if (f) return toggleFollow(f.dataset.followUid);
  const m = e.target.closest('[data-msg-user]');
  if (m) {
    if (!currentUser) return navigateTo('auth');
    openChatWithUser(m.dataset.msgUser);
    return;
  }
  const p = e.target.closest('[data-open-profile]');
  if (p) {
    viewingProfileUid = p.dataset.openProfile;
    navigateTo('profile', { uid: viewingProfileUid });
  }
});

// ==================== REAL-TIME INBOX, MESSAGE SETTINGS & PER-CHAT SETTINGS ====================
const emojiPopover = document.getElementById('emojiPickerPopover');
emojiPopover.innerHTML = CHAT_EMOJIS.map((em) => `<button type="button" class="emoji-opt-btn" data-emoji="${em}">${em}</button>`).join('');

document.getElementById('emojiPickerToggleBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  emojiPopover.classList.toggle('hidden');
});

emojiPopover.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-emoji]');
  if (!btn) return;
  const input = document.getElementById('chatInput');
  input.value += btn.dataset.emoji;
  input.focus();
});

document.addEventListener('click', (e) => {
  if (!emojiPopover.contains(e.target) && !e.target.closest('#emojiPickerToggleBtn')) {
    emojiPopover.classList.add('hidden');
  }
});

document.getElementById('saveLiveNoteBtn').addEventListener('click', async () => {
  if (!currentUser) return;
  const note = document.getElementById('myLiveNoteInput').value.trim();
  currentUser.liveNote = note;
  const idx = usersList.findIndex((u) => u.uid === currentUser.uid);
  if (idx !== -1) usersList[idx].liveNote = note;
  safeSet('st4_current_user', currentUser);
  safeSet('st4_users', usersList);
  if (isFirebaseReady && db) {
    db.collection('users').doc(currentUser.uid).update({ liveNote: note }).catch(() => {});
  }
  showToast(note ? 'Status note saved' : 'Status note cleared');
});

document.getElementById('attachMediaBtn').addEventListener('click', () => document.getElementById('chatMediaInput').click());
document.getElementById('attachDocBtn').addEventListener('click', () => document.getElementById('chatDocInput').click());

function showPendingAttachmentPreview() {
  const wrap = document.getElementById('chatAttachmentPreview');
  const info = document.getElementById('attPreviewInfo');
  if (!pendingChatAttachment) {
    wrap.classList.add('hidden');
    return;
  }
  wrap.classList.remove('hidden');
  if (pendingChatAttachment.type === 'image') {
    info.innerHTML = `<img src="${pendingChatAttachment.dataUrl}" alt="Photo" /><strong>${escapeHtml(pendingChatAttachment.name)}</strong>`;
  } else if (pendingChatAttachment.type === 'video') {
    info.innerHTML = `<video src="${pendingChatAttachment.dataUrl}" muted></video><strong>${escapeHtml(pendingChatAttachment.name)}</strong>`;
  } else {
    info.innerHTML = `${ICONS.file}<div><strong>${escapeHtml(pendingChatAttachment.name)}</strong><small class="muted-text"> (${pendingChatAttachment.sizeText})</small></div>`;
  }
}

document.getElementById('chatMediaInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    if (file.type.startsWith('video/')) {
      if (file.size > 900 * 1024) {
        showToast('Please select a short video under 900 KB for instant chat delivery.');
        e.target.value = '';
        return;
      }
      const dataUrl = await readFileAsDataUrl(file);
      pendingChatAttachment = { type: 'video', name: file.name, sizeText: formatFileSize(file.size), dataUrl };
    } else {
      const dataUrl = await compressImageFile(file, 1200, 0.8);
      pendingChatAttachment = { type: 'image', name: file.name, sizeText: formatFileSize(file.size), dataUrl };
    }
    showPendingAttachmentPreview();
  } catch (err) {
    showToast(err.message);
  }
  e.target.value = '';
});

document.getElementById('chatDocInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  if (file.size > 900 * 1024) {
    showToast('Document must be under 900 KB for cloud sync.');
    e.target.value = '';
    return;
  }
  try {
    const dataUrl = await readFileAsDataUrl(file);
    pendingChatAttachment = { type: 'doc', name: file.name, sizeText: formatFileSize(file.size), dataUrl };
    showPendingAttachmentPreview();
  } catch (err) {
    showToast(err.message);
  }
  e.target.value = '';
});

document.getElementById('clearChatAttachmentBtn').addEventListener('click', () => {
  pendingChatAttachment = null;
  showPendingAttachmentPreview();
});

function renderTickSvg(status) {
  if (status === 'processing') return `<span class="tick-wrap processing">${ICONS.clock} Sending</span>`;
  if (status === 'sent') return `<span class="tick-wrap sent">${ICONS.check} Sent</span>`;
  if (status === 'delivered') return `<span class="tick-wrap delivered">${ICONS.doubleCheck} Delivered</span>`;
  if (status === 'seen') return `<span class="tick-wrap seen">${ICONS.doubleCheck} Seen</span>`;
  return '';
}

function renderInboxList() {
  if (!currentUser) return;
  document.getElementById('myLiveNoteInput').value = currentUser.liveNote || '';
  const query = (document.getElementById('inboxSearchInput').value || '').trim().toLowerCase();
  let peers = usersList.filter((u) => u.uid !== currentUser.uid);

  if (query) {
    peers = peers.filter(
      (u) =>
        getPeerDisplayName(u).toLowerCase().includes(query) ||
        u.name.toLowerCase().includes(query) ||
        u.handle.toLowerCase().includes(query)
    );
  }

  const listEl = document.getElementById('convList');
  if (!peers.length) {
    listEl.innerHTML = '<p class="muted-text" style="padding:18px;text-align:center;">No conversations yet.</p>';
    return;
  }

  listEl.innerHTML = peers
    .map((peer) => {
      const chatId = getChatId(currentUser.uid, peer.uid);
      const msgs = localMessages[chatId] || [];
      const last = msgs[msgs.length - 1];
      const online = isUserOnline(peer);
      const pref = getPeerChatPref(peer.uid);
      const unread = unreadByPeer[peer.uid] || 0;

      let preview = formatPresenceText(peer);
      if (last) {
        if (last.text) preview = last.text;
        else if (last.attachment) preview = last.attachment.type === 'video' ? 'Video' : last.attachment.type === 'image' ? 'Photo' : 'Document';
      }
      return `
        <button type="button" class="conv-item ${activeChatPeerUid === peer.uid ? 'active' : ''}" data-chat-peer="${peer.uid}">
          <div class="avatar-presence-wrap">
            <span class="avatar md">${renderAvatarContent(peer, pref.customAvatar)}</span>
            <span class="presence-dot ${online ? 'online' : ''}"></span>
          </div>
          <div class="conv-meta">
            <div class="conv-top-line">
              <strong>${escapeHtml(getPeerDisplayName(peer))}</strong>
              <small>${last ? escapeHtml(last.time) : ''}</small>
            </div>
            <div class="conv-bottom-line">
              <p class="conv-preview">${escapeHtml(preview)}</p>
              ${unread > 0 ? `<span class="conv-unread-pill">${unread}</span>` : ''}
            </div>
            ${peer.liveNote ? `<span class="conv-note-tag">${escapeHtml(peer.liveNote)}</span>` : ''}
          </div>
        </button>
      `;
    })
    .join('');
}

document.getElementById('inboxSearchInput').addEventListener('input', renderInboxList);

function updateActiveChatHeaderPresence(typingText = '') {
  if (!activeChatPeerUid) return;
  const peer = usersList.find((u) => u.uid === activeChatPeerUid);
  if (!peer) return;

  const pref = getPeerChatPref(peer.uid);
  const online = isUserOnline(peer);

  document.getElementById('chatPanel').setAttribute('data-chat-theme', pref.theme || 'default');
  document.getElementById('chatPeerAvatar').innerHTML = renderAvatarContent(peer, pref.customAvatar);
  document.getElementById('chatPeerName').textContent = getPeerDisplayName(peer);
  document.getElementById('chatPeerDot').className = `presence-dot ${online ? 'online' : ''}`;

  const disappearBanner = document.getElementById('chatDisappearBanner');
  if (pref.disappearMs > 0) {
    const label = pref.disappearMs === 60000 ? '1 Minute' : pref.disappearMs === 3600000 ? '1 Hour' : '24 Hours';
    disappearBanner.textContent = `Disappearing messages on (${label})`;
    disappearBanner.classList.remove('hidden');
  } else {
    disappearBanner.classList.add('hidden');
  }

  const statusEl = document.getElementById('chatPeerPresenceText');
  if (typingText) {
    statusEl.textContent = typingText;
    statusEl.className = 'peer-status online';
  } else {
    statusEl.textContent = formatPresenceText(peer);
    statusEl.className = `peer-status ${online ? 'online' : ''}`;
  }
}

function renderChatMessages(chatId) {
  const container = document.getElementById('chatMessages');
  const pref = getPeerChatPref(activeChatPeerUid);
  const now = Date.now();
  const rawMsgs = localMessages[chatId] || [];

  // Filter out expired disappearing messages & messages deleted by current user
  const msgs = rawMsgs.filter((m) => {
    if (Array.isArray(m.deletedFor) && m.deletedFor.includes(currentUser.uid)) return false;
    if (pref.disappearMs > 0 && now - (m.ts || now) > pref.disappearMs) return false;
    return true;
  });

  if (!msgs.length) {
    container.innerHTML = '<p class="muted-text" style="text-align:center;margin-top:28px;">No messages yet. Say hello!</p>';
    return;
  }

  container.innerHTML = msgs
    .map((m) => {
      const isMe = m.senderId === currentUser.uid;
      const isStarred = Array.isArray(m.starredBy) && m.starredBy.includes(currentUser.uid);
      const isMenuOpen = openMsgMenuId === m.id;
      const reactions = m.reactions || {};

      let attHtml = '';
      if (m.attachment && m.attachment.type === 'image') {
        attHtml = `
          <div class="msg-media-wrap">
            <img src="${m.attachment.dataUrl}" alt="${escapeHtml(m.attachment.name)}" class="msg-photo" />
            <a href="${m.attachment.dataUrl}" download="${escapeHtml(m.attachment.name || 'photo.jpg')}" class="media-dl-btn" title="Download Photo">${ICONS.download}</a>
          </div>
        `;
      } else if (m.attachment && m.attachment.type === 'video') {
        attHtml = `
          <div class="msg-media-wrap">
            <video src="${m.attachment.dataUrl}" controls playsinline class="msg-video"></video>
            <a href="${m.attachment.dataUrl}" download="${escapeHtml(m.attachment.name || 'video.mp4')}" class="media-dl-btn" title="Download Video">${ICONS.download}</a>
          </div>
        `;
      } else if (m.attachment && m.attachment.type === 'doc') {
        attHtml = `
          <a href="${m.attachment.dataUrl}" download="${escapeHtml(m.attachment.name)}" class="msg-doc-card">
            ${ICONS.file}
            <div>
              <strong>${escapeHtml(m.attachment.name)}</strong>
              <small>${escapeHtml(m.attachment.sizeText || 'Document')} • Download</small>
            </div>
          </a>
        `;
      }

      const replyHtml = m.replyTo
        ? `<div class="msg-reply-quote"><strong>${escapeHtml(m.replyTo.senderName)}</strong><span>${escapeHtml(m.replyTo.text)}</span></div>`
        : '';

      const reactPills = Object.entries(reactions)
        .filter(([, arr]) => Array.isArray(arr) && arr.length > 0)
        .map(([em, arr]) => `<button type="button" class="msg-react-pill" data-msg-react="${m.id}|${em}">${em} ${arr.length}</button>`)
        .join('');

      const menuReactBtns = MSG_REACTIONS.map(
        (em) => `<button type="button" class="menu-react-btn" data-msg-react="${m.id}|${em}">${em}</button>`
      ).join('');

      return `
        <div class="msg-row ${isMe ? 'me' : 'them'}">
          <div class="msg-bubble-wrap">
            <div class="msg-bubble">
              ${m.forwarded ? '<div class="msg-forwarded-tag">Forwarded</div>' : ''}
              ${replyHtml}
              ${attHtml}
              ${m.text ? `<div>${escapeHtml(m.text)}</div>` : ''}
            </div>
            <button type="button" class="msg-dots-btn" data-msg-menu="${m.id}" title="Message options" aria-label="Message options">${ICONS.dots}</button>
            ${
              isMenuOpen
                ? `<div class="msg-menu-pop">
                     <div class="menu-react-strip">${menuReactBtns}</div>
                     <button type="button" class="menu-act-btn" data-msg-reply="${m.id}">Reply</button>
                     <button type="button" class="menu-act-btn" data-msg-forward="${m.id}">Forward</button>
                     <button type="button" class="menu-act-btn" data-msg-star="${m.id}">${isStarred ? 'Unstar' : 'Star'}</button>
                     <button type="button" class="menu-act-btn danger" data-msg-delete="${m.id}">Delete</button>
                   </div>`
                : ''
            }
          </div>
          ${reactPills ? `<div class="msg-react-row">${reactPills}</div>` : ''}
          <div class="msg-meta">
            ${isStarred ? '<span class="msg-star-badge" title="Starred">★</span>' : ''}
            <span>${escapeHtml(m.time || '')}</span>
            ${isMe ? renderTickSvg(m.status) : ''}
          </div>
        </div>
      `;
    })
    .join('');

  container.scrollTop = container.scrollHeight;
}

function detachActiveChatListeners() {
  if (unsubscribeChatMessages) {
    unsubscribeChatMessages();
    unsubscribeChatMessages = null;
  }
  if (unsubscribeChatMeta) {
    unsubscribeChatMeta();
    unsubscribeChatMeta = null;
  }
}

function markVisibleChatMessagesSeen(peerUid) {
  if (!currentUser || !peerUid) return;
  unreadByPeer[peerUid] = 0;
  safeSet('st4_unread_peers', unreadByPeer);
  updateInboxUnreadBadge();

  if (!isFirebaseReady || !db) return;
  const chatId = getChatId(currentUser.uid, peerUid);
  const nextStatus = msgSettings.readReceipts ? 'seen' : 'delivered';
  db.collection('chats')
    .doc(chatId)
    .collection('messages')
    .where('receiverId', '==', currentUser.uid)
    .get()
    .then((snap) => {
      snap.forEach((doc) => {
        const d = doc.data();
        if (d.status !== 'seen') {
          doc.ref.update({ status: nextStatus }).catch(() => {});
        }
      });
    })
    .catch(() => {});
}

function attachActiveChatListeners(peerUid) {
  detachActiveChatListeners();
  if (!currentUser || !peerUid) return;

  const chatId = getChatId(currentUser.uid, peerUid);
  if (isFirebaseReady && db) {
    unsubscribeChatMessages = db
      .collection('chats')
      .doc(chatId)
      .collection('messages')
      .orderBy('ts', 'asc')
      .onSnapshot((snap) => {
        const list = [];
        const shell = document.querySelector('.inbox-shell');
        const isDesktop = window.innerWidth > 680;
        const isChatVisible =
          activePage === 'inbox' &&
          activeChatPeerUid === peerUid &&
          !document.hidden &&
          (isDesktop || (shell && shell.classList.contains('chat-open')));

        snap.forEach((doc) => {
          const data = doc.data();
          list.push({ id: doc.id, ...data });
          if (data.receiverId === currentUser.uid && data.status !== 'seen' && isChatVisible) {
            doc.ref.update({ status: msgSettings.readReceipts ? 'seen' : 'delivered' }).catch(() => {});
          }
        });

        if (isChatVisible && (unreadByPeer[peerUid] || 0) > 0) {
          unreadByPeer[peerUid] = 0;
          safeSet('st4_unread_peers', unreadByPeer);
          updateInboxUnreadBadge();
        }
        localMessages[chatId] = list;
        safeSet('st4_messages', localMessages);
        renderChatMessages(chatId);
        renderInboxList();
      });

    unsubscribeChatMeta = db
      .collection('chats')
      .doc(chatId)
      .onSnapshot((docSnap) => {
        const data = docSnap.exists ? docSnap.data() : {};
        const typingMap = data.typing || {};
        updateActiveChatHeaderPresence(typingMap[peerUid] ? 'typing...' : '');
      });
  } else {
    renderChatMessages(chatId);
  }
}

function openChatWithUser(peerUid) {
  if (!currentUser) return navigateTo('auth');
  const peer = usersList.find((u) => u.uid === peerUid);
  if (!peer) return;

  activeChatPeerUid = peerUid;
  unreadByPeer[peerUid] = 0;
  safeSet('st4_unread_peers', unreadByPeer);
  updateInboxUnreadBadge();

  navigateTo('inbox', { skipReattach: true });

  document.querySelector('.inbox-shell').classList.add('chat-open');
  document.getElementById('chatEmptyState').classList.add('hidden');
  document.getElementById('chatActiveWrap').classList.remove('hidden');

  updateActiveChatHeaderPresence();
  renderInboxList();
  attachActiveChatListeners(peerUid);
}

document.getElementById('chatInput').addEventListener('input', () => {
  if (!isFirebaseReady || !db || !currentUser || !activeChatPeerUid) return;
  const chatId = getChatId(currentUser.uid, activeChatPeerUid);
  db.collection('chats').doc(chatId).set({ typing: { [currentUser.uid]: true } }, { merge: true }).catch(() => {});
  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => {
    db.collection('chats').doc(chatId).set({ typing: { [currentUser.uid]: false } }, { merge: true }).catch(() => {});
  }, 1800);
});

document.getElementById('convList').addEventListener('click', (e) => {
  const item = e.target.closest('[data-chat-peer]');
  if (item) openChatWithUser(item.dataset.chatPeer);
});

document.getElementById('chatBackBtn').addEventListener('click', () => {
  document.querySelector('.inbox-shell').classList.remove('chat-open');
  detachActiveChatListeners();
  activeChatPeerUid = null;
  renderInboxList();
});

function openPeerProfileFromInbox() {
  if (!activeChatPeerUid) return;
  viewingProfileUid = activeChatPeerUid;
  navigateTo('profile', { uid: activeChatPeerUid });
}

document.getElementById('chatPeerProfileTrigger').addEventListener('click', openPeerProfileFromInbox);
document.getElementById('chatViewProfileBtn').addEventListener('click', openPeerProfileFromInbox);

// Separate Settings Buttons: Inbox ⚙️ -> Message Settings | Active Chat ⚙️ -> Per-Chat Settings
document.getElementById('inboxMessageSettingsBtn').addEventListener('click', () => navigateTo('messageSettings'));
document.getElementById('chatPeerSettingsBtn').addEventListener('click', () => {
  if (!activeChatPeerUid) return;
  navigateTo('chatSettings');
});

// Message Settings Page
function populateMessageSettingsPage() {
  document.getElementById('msgSoundToggle').checked = Boolean(msgSettings.sound);
  document.getElementById('msgReadReceiptsToggle').checked = Boolean(msgSettings.readReceipts);
  document.getElementById('msgDefaultDisappear').value = String(msgSettings.defaultDisappear || 0);
}

document.getElementById('msgSettingsBackBtn').addEventListener('click', () => navigateTo('inbox'));

document.getElementById('messageSettingsForm').addEventListener('submit', (e) => {
  e.preventDefault();
  msgSettings = {
    sound: document.getElementById('msgSoundToggle').checked,
    readReceipts: document.getElementById('msgReadReceiptsToggle').checked,
    defaultDisappear: Number(document.getElementById('msgDefaultDisappear').value) || 0
  };
  safeSet('st4_msg_settings', msgSettings);
  showToast('Message settings saved');
  navigateTo('inbox');
});

// Per-Chat Settings Page
function populateChatSettingsPage() {
  const peer = usersList.find((u) => u.uid === activeChatPeerUid);
  if (!peer) return navigateTo('inbox');
  const pref = getPeerChatPref(peer.uid);
  pendingChatCustomAvatar = pref.customAvatar || '';

  document.getElementById('chatSetPeerLabel').textContent = `Customizing chat with ${peer.name} (@${peer.handle})`;
  document.getElementById('chatCustomNameInput').value = pref.customName || '';
  document.getElementById('chatCustomAvatarPreview').innerHTML = renderAvatarContent(peer, pendingChatCustomAvatar);
  document.getElementById('chatDisappearSelect').value = String(pref.disappearMs || 0);

  document.querySelectorAll('[data-chat-theme]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.chatTheme === (pref.theme || 'default'));
  });
}

document.getElementById('chatSettingsBackBtn').addEventListener('click', () => {
  if (activeChatPeerUid) openChatWithUser(activeChatPeerUid);
  else navigateTo('inbox');
});

document.getElementById('chatThemeSwatches').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-chat-theme]');
  if (!btn) return;
  document.querySelectorAll('[data-chat-theme]').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
});

document.getElementById('changeChatCustomAvatarBtn').addEventListener('click', () => {
  document.getElementById('chatCustomAvatarInput').click();
});

document.getElementById('chatCustomAvatarInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    pendingChatCustomAvatar = await compressImageFile(file, 220, 0.78);
    document.getElementById('chatCustomAvatarPreview').innerHTML = `<img src="${pendingChatCustomAvatar}" alt="Avatar" />`;
  } catch (err) {
    showToast(err.message);
  }
  e.target.value = '';
});

document.getElementById('resetChatCustomAvatarBtn').addEventListener('click', () => {
  pendingChatCustomAvatar = '';
  const peer = usersList.find((u) => u.uid === activeChatPeerUid);
  document.getElementById('chatCustomAvatarPreview').innerHTML = renderAvatarContent(peer, '');
});

document.getElementById('chatSettingsForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!activeChatPeerUid) return;
  const activeSwatch = document.querySelector('[data-chat-theme].active');
  chatPrefs[activeChatPeerUid] = {
    theme: activeSwatch ? activeSwatch.dataset.chatTheme : 'default',
    customName: document.getElementById('chatCustomNameInput').value.trim(),
    customAvatar: pendingChatCustomAvatar,
    disappearMs: Number(document.getElementById('chatDisappearSelect').value) || 0
  };
  safeSet('st4_chat_prefs', chatPrefs);
  showToast('Chat settings updated');
  openChatWithUser(activeChatPeerUid);
});

// Send Message
document.getElementById('chatForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!currentUser || !activeChatPeerUid) return;

  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  const attachment = pendingChatAttachment ? { ...pendingChatAttachment } : null;
  if (!text && !attachment) return;

  input.value = '';
  pendingChatAttachment = null;
  showPendingAttachmentPreview();
  emojiPopover.classList.add('hidden');

  const chatId = getChatId(currentUser.uid, activeChatPeerUid);
  const msgId = 'm_' + Date.now();
  const nowMs = Date.now();
  const replyTo = pendingChatReply ? { ...pendingChatReply } : null;
  pendingChatReply = null;
  document.getElementById('chatReplyPreview').classList.add('hidden');

  const msgObj = {
    id: msgId,
    senderId: currentUser.uid,
    receiverId: activeChatPeerUid,
    text,
    attachment,
    replyTo,
    reactions: {},
    starredBy: [],
    status: 'processing',
    time: formatClockTime(nowMs),
    ts: nowMs
  };

  localMessages[chatId] = localMessages[chatId] || [];
  localMessages[chatId].push(msgObj);
  renderChatMessages(chatId);
  renderInboxList();
  playMessageSound('send');

  try {
    if (isFirebaseReady && db) {
      const peer = usersList.find((u) => u.uid === activeChatPeerUid);
      const initialStatus = isUserOnline(peer) ? 'delivered' : 'sent';

      // Ensure live listener is attached if somehow detached
      if (!unsubscribeChatMessages) {
        attachActiveChatListeners(activeChatPeerUid);
      }

      const ref = db.collection('chats').doc(chatId).collection('messages').doc(msgId);
      await ref.set({ ...msgObj, status: initialStatus });

      // Immediately update local UI from Sending -> Sent/Delivered
      const arr = localMessages[chatId] || [];
      const localItem = arr.find((m) => m.id === msgId);
      if (localItem && localItem.status === 'processing') {
        localItem.status = initialStatus;
        safeSet('st4_messages', localMessages);
        renderChatMessages(chatId);
      }

      // Update parent chat metadata so receiver's global listener marks Delivered & updates Inbox badge!
      await db.collection('chats').doc(chatId).set(
        {
          participants: [currentUser.uid, activeChatPeerUid],
          lastSenderId: currentUser.uid,
          lastMessageTs: nowMs,
          typing: { [currentUser.uid]: false }
        },
        { merge: true }
      );
    }

    if (isExpressOnline) {
      expressApi('/api/messages', {
        method: 'POST',
        body: JSON.stringify({ chatId, ...msgObj, status: 'sent' })
      }).catch(() => {});
    }
  } catch (err) {
    showToast('Failed to send message');
  }
});

// ==================== PROFILE & SETTINGS PAGES (WITH MUTUAL FOLLOW PRIVACY) ====================
function renderProfile(uid) {
  const user = usersList.find((u) => u.uid === uid) || currentUser;
  if (!user) return;

  const isMe = currentUser && currentUser.uid === user.uid;
  const canView = canViewFullProfile(user);
  const userPosts = postsList.filter((p) => p.authorId === user.uid);
  const online = isUserOnline(user);

  const coverBanner = document.getElementById('profCoverBanner');
  coverBanner.style.backgroundImage = user.coverUrl
    ? `url('${user.coverUrl}')`
    : 'linear-gradient(125deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)';

  document.getElementById('profAvatar').innerHTML = renderAvatarContent(user);
  document.getElementById('profPresenceDot').className = `presence-dot lg ${online ? 'online' : ''}`;
  document.getElementById('profName').textContent = user.name;
  document.getElementById('profHandle').textContent = '@' + user.handle;

  const presPill = document.getElementById('profPresenceText');
  presPill.textContent = canView ? formatPresenceText(user) : 'Private';
  presPill.className = `presence-pill ${canView && online ? 'online' : ''}`;

  document.getElementById('profBio').textContent = canView ? (user.bio || '') : '';

  const metaLinks = [];
  if (canView) {
    if (user.location) metaLinks.push(`<span>${ICONS.pin} ${escapeHtml(user.location)}</span>`);
    if (user.fullPhone && isMe) metaLinks.push(`<span>${ICONS.phone} ${escapeHtml(user.fullPhone)}</span>`);
    if (user.website) metaLinks.push(`<a href="${escapeHtml(user.website)}" target="_blank" rel="noopener">${ICONS.link} ${escapeHtml(user.website.replace(/^https?:\/\//, ''))}</a>`);
  }
  document.getElementById('profMetaLinks').innerHTML = metaLinks.join('');

  const followersArr = user.followers || [];
  const followingArr = user.following || [];
  document.getElementById('profPostsCount').textContent = userPosts.length;
  document.getElementById('profFollowersCount').textContent = followersArr.length;
  document.getElementById('profFollowingCount').textContent = followingArr.length;
  document.getElementById('profPostsHeading').textContent = isMe ? 'Your Posts' : `${user.name}'s Posts`;

  document.getElementById('profFollowersBtn').onclick = () => {
    if (!canView) return showToast('Mutual follow required to view connections');
    navigateTo('peopleList', {
      title: `${user.name}'s Followers`,
      subtitle: `${followersArr.length} followers`,
      uids: followersArr
    });
  };

  document.getElementById('profFollowingBtn').onclick = () => {
    if (!canView) return showToast('Mutual follow required to view connections');
    navigateTo('peopleList', {
      title: `${user.name} Following`,
      subtitle: `Following ${followingArr.length} people`,
      uids: followingArr
    });
  };

  const actionsCol = document.getElementById('profActionsCol');
  if (isMe) {
    actionsCol.innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" id="profCreatePostBtn">${ICONS.plus} Post</button>
      <button type="button" class="btn btn-outline btn-sm" id="profOpenSettingsBtn">${ICONS.settings} Edit Profile</button>
    `;
    document.getElementById('profCreatePostBtn').addEventListener('click', () => navigateTo('create'));
    document.getElementById('profOpenSettingsBtn').addEventListener('click', () => navigateTo('settings'));
  } else {
    actionsCol.innerHTML = `
      <button type="button" class="btn ${isFollowing(user.uid) ? 'btn-outline' : 'btn-primary'} btn-sm" id="profFollowBtn">
        ${isFollowing(user.uid) ? 'Following' : 'Follow'}
      </button>
      <button type="button" class="btn btn-accent btn-sm" id="profMessageBtn">Message</button>
    `;
    document.getElementById('profFollowBtn').addEventListener('click', () => toggleFollow(user.uid));
    document.getElementById('profMessageBtn').addEventListener('click', () => openChatWithUser(user.uid));
  }

  const listEl = document.getElementById('profPostsList');
  if (!canView) {
    listEl.innerHTML = `
      <div class="card private-lock-card">
        <div class="empty-svg-circle">${ICONS.lock}</div>
        <h3>Private Account</h3>
        <p class="muted-text">Follow each other to see ${escapeHtml(user.name)}'s posts and profile details.</p>
      </div>
    `;
  } else if (!userPosts.length) {
    listEl.innerHTML = '<div class="card"><p class="muted-text">No posts yet.</p></div>';
  } else {
    listEl.innerHTML = userPosts.map(buildPostCardHtml).join('');
  }
}

function populateSettingsPage() {
  if (!currentUser) return;
  pendingAvatarData = currentUser.avatarUrl || '';
  pendingCoverData = currentUser.coverUrl || '';

  const coverBox = document.getElementById('setCoverPreview');
  coverBox.style.backgroundImage = pendingCoverData
    ? `url('${pendingCoverData}')`
    : 'linear-gradient(125deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)';

  document.getElementById('setAvatarPreview').innerHTML = renderAvatarContent(currentUser);
  document.getElementById('setName').value = currentUser.name || '';
  document.getElementById('setHandle').value = currentUser.handle || '';
  document.getElementById('setCountryCode').value = currentUser.countryCode || '+91';
  document.getElementById('setCountryCode').dispatchEvent(new Event('change'));
  document.getElementById('setPhone').value = currentUser.phone || '';
  document.getElementById('setBio').value = currentUser.bio || '';
  document.getElementById('setLocation').value = currentUser.location || '';
  document.getElementById('setWebsite').value = currentUser.website || '';
  document.getElementById('setPrivacy').value = currentUser.privacy === 'followers' ? 'mutual' : (currentUser.privacy || 'public');
  document.getElementById('passChangeError').textContent = '';
  document.getElementById('passChangeSuccess').classList.add('hidden');
}

document.getElementById('settingsBackBtn').addEventListener('click', () => {
  viewingProfileUid = currentUser.uid;
  navigateTo('profile');
});

document.getElementById('changeCoverBtn').addEventListener('click', () => document.getElementById('coverFileInput').click());
document.getElementById('coverFileInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    pendingCoverData = await compressImageFile(file, 1200, 0.78);
    document.getElementById('setCoverPreview').style.backgroundImage = `url('${pendingCoverData}')`;
    showToast('Cover photo selected — save changes');
  } catch (err) {
    showToast(err.message);
  }
  e.target.value = '';
});

document.getElementById('changeAvatarBtn').addEventListener('click', () => document.getElementById('avatarFileInput').click());
document.getElementById('avatarFileInput').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    pendingAvatarData = await compressImageFile(file, 300, 0.8);
    document.getElementById('setAvatarPreview').innerHTML = `<img src="${pendingAvatarData}" alt="Avatar" />`;
    showToast('Profile photo selected — save changes');
  } catch (err) {
    showToast(err.message);
  }
  e.target.value = '';
});

document.getElementById('settingsForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!currentUser) return;

  const name = document.getElementById('setName').value.trim();
  const handle = document.getElementById('setHandle').value.trim().replace(/[^a-zA-Z0-9_]/g, '').toLowerCase();
  const countryCode = document.getElementById('setCountryCode').value;
  const rawPhone = document.getElementById('setPhone').value.trim();
  const bio = document.getElementById('setBio').value.trim();
  const location = document.getElementById('setLocation').value.trim();
  const website = document.getElementById('setWebsite').value.trim();
  const privacy = document.getElementById('setPrivacy').value;

  if (!name || handle.length < 3) {
    showToast('Name and username (min 3 characters) are required.');
    return;
  }
  if (usersList.some((u) => u.uid !== currentUser.uid && u.handle === handle)) {
    showToast('This username is already taken.');
    return;
  }

  let cleanPhone = '';
  let fullPhone = '';
  if (rawPhone) {
    const check = validatePhone(countryCode, rawPhone);
    if (!check.valid) {
      showToast(check.message);
      return;
    }
    cleanPhone = check.digits;
    fullPhone = check.formatted;
  }

  currentUser = {
    ...currentUser,
    name,
    handle,
    countryCode,
    phone: cleanPhone,
    fullPhone,
    bio,
    location,
    website,
    privacy,
    avatarUrl: pendingAvatarData,
    coverUrl: pendingCoverData
  };

  const idx = usersList.findIndex((u) => u.uid === currentUser.uid);
  if (idx !== -1) usersList[idx] = { ...usersList[idx], ...currentUser };

  safeSet('st4_current_user', currentUser);
  safeSet('st4_users', usersList);

  if (isFirebaseReady && db) {
    try {
      if (auth.currentUser) await auth.currentUser.updateProfile({ displayName: name });
      await db.collection('users').doc(currentUser.uid).set(currentUser, { merge: true });
    } catch (err) {}
  }

  if (isExpressOnline) {
    expressApi(`/api/users/${encodeURIComponent(currentUser.uid)}`, {
      method: 'PUT',
      body: JSON.stringify(currentUser)
    }).catch(() => {});
  }

  showToast('Profile saved');
});

document.getElementById('changePasswordForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!currentUser) return;

  const currentPass = document.getElementById('currentPassInput').value;
  const newPass = document.getElementById('newPassInput').value;
  const confirmPass = document.getElementById('confirmNewPassInput').value;
  const errEl = document.getElementById('passChangeError');
  const okEl = document.getElementById('passChangeSuccess');
  errEl.textContent = '';
  okEl.classList.add('hidden');

  if (newPass.length < 6) {
    errEl.textContent = 'New password must be at least 6 characters.';
    return;
  }
  if (newPass !== confirmPass) {
    errEl.textContent = 'Passwords do not match.';
    return;
  }

  try {
    if (isFirebaseReady && auth && auth.currentUser) {
      const cred = firebase.auth.EmailAuthProvider.credential(currentUser.email, currentPass);
      await auth.currentUser.reauthenticateWithCredential(cred);
      await auth.currentUser.updatePassword(newPass);
      e.target.reset();
      okEl.textContent = 'Password updated successfully.';
      okEl.classList.remove('hidden');
      showToast('Password changed');
    } else {
      errEl.textContent = 'Sign in with Firebase to update your password.';
    }
  } catch (err) {
    errEl.textContent = err.message || 'Current password is incorrect.';
  }
});

document.getElementById('settingsLogoutBtn').addEventListener('click', async () => {
  await updateMyPresence(false);
  stopPresenceHeartbeat();
  if (unsubscribeChatMessages) unsubscribeChatMessages();
  if (unsubscribeChatMeta) unsubscribeChatMeta();
  if (unsubscribeGlobalChats) unsubscribeGlobalChats();
  if (unsubscribeNotifications) unsubscribeNotifications();
  if (isFirebaseReady && auth) {
    await auth.signOut().catch(() => {});
  }
  currentUser = null;
  activeChatPeerUid = null;
  notificationsList = [];
  unreadByPeer = {};
  localStorage.removeItem('st4_current_user');
  updateTopbarAuthUI();
  updateNotificationBadge();
  updateInboxUnreadBadge();
  showToast('Signed out');
  navigateTo('auth');
});

// ==================== BACKGROUND SYNC ====================
expressApi('/api/health').then((r) => {
  if (r && r.status === 'ok') isExpressOnline = true;
}).catch(() => {});

if (isFirebaseReady && db) {
  db.collection('posts')
    .orderBy('createdAtMs', 'desc')
    .onSnapshot((snap) => {
      postsList = snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter(isRealPostDoc);
      safeSet('st4_posts', postsList);
      if (activePage === 'feed') renderFeed();
      if (activePage === 'explore') renderExplore();
      if (activePage === 'profile') renderProfile(viewingProfileUid);
    });

  db.collection('users').onSnapshot((snap) => {
    usersList = snap.docs.map((d) => ({ uid: d.id, ...d.data() })).filter(isRealUserDoc);
    safeSet('st4_users', usersList);
    if (activePage === 'feed') renderSidebar();
    if (activePage === 'explore') renderExplore();
    if (activePage === 'inbox') {
      renderInboxList();
      updateActiveChatHeaderPresence();
    }
    if (activePage === 'profile') renderProfile(viewingProfileUid);
  });
}

if (isFirebaseReady && auth) {
  auth.onAuthStateChanged(async (user) => {
    if (user && user.emailVerified) {
      try {
        const snap = await db.collection('users').doc(user.uid).get();
        if (snap.exists) {
          currentUser = snap.data();
          safeSet('st4_current_user', currentUser);
        }
      } catch (e) {}
      startPresenceHeartbeat();
      startGlobalChatsListener();
      listenToMyNotifications();
    } else if (user && !user.emailVerified) {
      currentUser = null;
      localStorage.removeItem('st4_current_user');
    }
    updateTopbarAuthUI();
  });
} else if (currentUser) {
  startPresenceHeartbeat();
}

updateTopbarAuthUI();
updateNotificationBadge();
updateInboxUnreadBadge();
renderFeed();
// ==================== v9: MESSAGE 3-DOTS ACTIONS (REACT, REPLY, FORWARD, STAR, DELETE) ====================
document.getElementById('clearChatReplyBtn').addEventListener('click', () => {
  pendingChatReply = null;
  document.getElementById('chatReplyPreview').classList.add('hidden');
});

document.getElementById('chatMessages').addEventListener('click', async (e) => {
  if (!currentUser || !activeChatPeerUid) return;
  const chatId = getChatId(currentUser.uid, activeChatPeerUid);
  const msgs = localMessages[chatId] || [];

  const menuBtn = e.target.closest('[data-msg-menu]');
  if (menuBtn) {
    e.stopPropagation();
    const id = menuBtn.dataset.msgMenu;
    openMsgMenuId = openMsgMenuId === id ? null : id;
    renderChatMessages(chatId);
    return;
  }

  const reactBtn = e.target.closest('[data-msg-react]');
  if (reactBtn) {
    const [msgId, emoji] = reactBtn.dataset.msgReact.split('|');
    const msg = msgs.find((m) => m.id === msgId);
    if (!msg) return;
    msg.reactions = msg.reactions || {};
    msg.reactions[emoji] = Array.isArray(msg.reactions[emoji]) ? msg.reactions[emoji] : [];
    if (msg.reactions[emoji].includes(currentUser.uid)) {
      msg.reactions[emoji] = msg.reactions[emoji].filter((id) => id !== currentUser.uid);
    } else {
      msg.reactions[emoji].push(currentUser.uid);
    }
    openMsgMenuId = null;
    safeSet('st4_messages', localMessages);
    renderChatMessages(chatId);
    if (isFirebaseReady && db) {
      db.collection('chats').doc(chatId).collection('messages').doc(msgId).update({ reactions: msg.reactions }).catch(() => {});
    }
    return;
  }

  const replyBtn = e.target.closest('[data-msg-reply]');
  if (replyBtn) {
    const msg = msgs.find((m) => m.id === replyBtn.dataset.msgReply);
    if (!msg) return;
    const peer = usersList.find((u) => u.uid === activeChatPeerUid);
    const senderName = msg.senderId === currentUser.uid ? 'You' : getPeerDisplayName(peer);
    const snippet = msg.text || (msg.attachment ? msg.attachment.name || msg.attachment.type : 'Media');
    pendingChatReply = { id: msg.id, senderName, text: snippet.slice(0, 70) };
    document.getElementById('replyPreviewAuthor').textContent = `Replying to ${senderName}`;
    document.getElementById('replyPreviewText').textContent = pendingChatReply.text;
    document.getElementById('chatReplyPreview').classList.remove('hidden');
    openMsgMenuId = null;
    renderChatMessages(chatId);
    document.getElementById('chatInput').focus();
    return;
  }

  const starBtn = e.target.closest('[data-msg-star]');
  if (starBtn) {
    const msgId = starBtn.dataset.msgStar;
    const msg = msgs.find((m) => m.id === msgId);
    if (!msg) return;
    msg.starredBy = Array.isArray(msg.starredBy) ? msg.starredBy : [];
    const already = msg.starredBy.includes(currentUser.uid);
    if (already) {
      msg.starredBy = msg.starredBy.filter((id) => id !== currentUser.uid);
      showToast('Message unstarred');
    } else {
      msg.starredBy.push(currentUser.uid);
      showToast('Message starred');
    }
    openMsgMenuId = null;
    safeSet('st4_messages', localMessages);
    renderChatMessages(chatId);
    if (isFirebaseReady && db) {
      db.collection('chats').doc(chatId).collection('messages').doc(msgId).update({ starredBy: msg.starredBy }).catch(() => {});
    }
    return;
  }

  const fwdBtn = e.target.closest('[data-msg-forward]');
  if (fwdBtn) {
    const msg = msgs.find((m) => m.id === fwdBtn.dataset.msgForward);
    if (!msg) return;
    pendingForwardMsg = msg;
    openMsgMenuId = null;
    renderChatMessages(chatId);
    openForwardModal();
    return;
  }

  const delBtn = e.target.closest('[data-msg-delete]');
  if (delBtn) {
    const msgId = delBtn.dataset.msgDelete;
    const msg = msgs.find((m) => m.id === msgId);
    if (!msg) return;
    if (!window.confirm('Delete this message?')) return;
    openMsgMenuId = null;

    if (msg.senderId === currentUser.uid) {
      localMessages[chatId] = msgs.filter((m) => m.id !== msgId);
      if (isFirebaseReady && db) {
        db.collection('chats').doc(chatId).collection('messages').doc(msgId).delete().catch(() => {});
      }
    } else {
      msg.deletedFor = Array.isArray(msg.deletedFor) ? msg.deletedFor : [];
      if (!msg.deletedFor.includes(currentUser.uid)) msg.deletedFor.push(currentUser.uid);
      if (isFirebaseReady && db) {
        db.collection('chats').doc(chatId).collection('messages').doc(msgId).update({ deletedFor: msg.deletedFor }).catch(() => {});
      }
    }
    safeSet('st4_messages', localMessages);
    renderChatMessages(chatId);
    renderInboxList();
    showToast('Message deleted');
  }
});

// Forward Modal Logic
function openForwardModal() {
  const listEl = document.getElementById('forwardUserList');
  const peers = usersList.filter((u) => currentUser && u.uid !== currentUser.uid);
  if (!peers.length) {
    listEl.innerHTML = '<p class="muted-text">No other users available to forward.</p>';
  } else {
    listEl.innerHTML = peers
      .map(
        (u) => `
        <div class="person-row">
          <div class="person-row-left">
            <span class="avatar sm">${renderAvatarContent(u)}</span>
            <div>
              <strong>${escapeHtml(getPeerDisplayName(u))}</strong>
              <small>@${escapeHtml(u.handle)}</small>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-xs" data-fwd-to="${u.uid}">Send</button>
        </div>
      `
      )
      .join('');
  }
  document.getElementById('forwardModal').classList.remove('hidden');
}

document.getElementById('closeForwardModalBtn').addEventListener('click', () => {
  pendingForwardMsg = null;
  document.getElementById('forwardModal').classList.add('hidden');
});

document.getElementById('forwardUserList').addEventListener('click', async (e) => {
  const btn = e.target.closest('[data-fwd-to]');
  if (!btn || !pendingForwardMsg || !currentUser) return;
  const targetUid = btn.dataset.fwdTo;
  const targetPeer = usersList.find((u) => u.uid === targetUid);
  const targetChatId = getChatId(currentUser.uid, targetUid);
  const nowMs = Date.now();
  const newMsgId = 'm_' + nowMs;
  const initialStatus = isUserOnline(targetPeer) ? 'delivered' : 'sent';

  const fwdObj = {
    id: newMsgId,
    senderId: currentUser.uid,
    receiverId: targetUid,
    text: pendingForwardMsg.text || '',
    attachment: pendingForwardMsg.attachment || null,
    forwarded: true,
    reactions: {},
    starredBy: [],
    status: initialStatus,
    time: formatClockTime(nowMs),
    ts: nowMs
  };

  localMessages[targetChatId] = localMessages[targetChatId] || [];
  localMessages[targetChatId].push(fwdObj);
  safeSet('st4_messages', localMessages);

  if (isFirebaseReady && db) {
    try {
      await db.collection('chats').doc(targetChatId).collection('messages').doc(newMsgId).set(fwdObj);
      await db.collection('chats').doc(targetChatId).set(
        {
          participants: [currentUser.uid, targetUid],
          lastSenderId: currentUser.uid,
          lastMessageTs: nowMs
        },
        { merge: true }
      );
    } catch (err) {}
  }

  pendingForwardMsg = null;
  document.getElementById('forwardModal').classList.add('hidden');
  playMessageSound('send');
  showToast(`Forwarded to ${targetPeer ? targetPeer.name : 'user'}`);
});

// Close open 3-dots menus when clicking outside
document.addEventListener('click', (e) => {
  if (openMsgMenuId && !e.target.closest('.msg-menu-pop') && !e.target.closest('.msg-dots-btn')) {
    openMsgMenuId = null;
    if (activePage === 'inbox' && activeChatPeerUid && currentUser) {
      renderChatMessages(getChatId(currentUser.uid, activeChatPeerUid));
    }
  }
  if (openCommentMenuKey && !e.target.closest('.c-menu-pop') && !e.target.closest('.c-dots-btn')) {
    openCommentMenuKey = null;
    if (activePage === 'profile') renderProfile(viewingProfileUid);
    else if (activePage === 'feed') renderFeed();
  }
});

// ==================== v9: DELETE OWN PROFILE PERMANENTLY ====================
document.getElementById('deleteAccountBtn').addEventListener('click', async () => {
  if (!currentUser) return;
  const confirmed = window.confirm('Are you sure you want to permanently delete your Social Tree profile and all your posts? This cannot be undone.');
  if (!confirmed) return;

  const myUid = currentUser.uid;
  const myEmail = currentUser.email;

  try {
    if (isFirebaseReady && auth && auth.currentUser && db) {
      // 1. Delete user's posts
      const myPostsSnap = await db.collection('posts').where('authorId', '==', myUid).get();
      const batch = db.batch();
      myPostsSnap.forEach((doc) => batch.delete(doc.ref));
      // 2. Delete user's profile doc
      batch.delete(db.collection('users').doc(myUid));
      await batch.commit();

      // 3. Delete Firebase Auth account (prompt password if recent login required)
      try {
        await auth.currentUser.delete();
      } catch (authErr) {
        if (authErr && authErr.code === 'auth/requires-recent-login') {
          const pass = window.prompt('For security, enter your current password to confirm account deletion:');
          if (!pass) {
            showToast('Account deletion cancelled');
            return;
          }
          const cred = firebase.auth.EmailAuthProvider.credential(myEmail, pass);
          await auth.currentUser.reauthenticateWithCredential(cred);
          await auth.currentUser.delete();
        } else {
          throw authErr;
        }
      }
    }

    stopPresenceHeartbeat();
    detachActiveChatListeners();
    if (unsubscribeGlobalChats) unsubscribeGlobalChats();
    if (unsubscribeNotifications) unsubscribeNotifications();

    postsList = postsList.filter((p) => p.authorId !== myUid);
    usersList = usersList.filter((u) => u.uid !== myUid);
    currentUser = null;
    activeChatPeerUid = null;
    notificationsList = [];
    unreadByPeer = {};

    safeSet('st4_posts', postsList);
    safeSet('st4_users', usersList);
    localStorage.removeItem('st4_current_user');
    updateTopbarAuthUI();
    updateNotificationBadge();
    updateInboxUnreadBadge();
    showToast('Your profile has been permanently deleted');
    navigateTo('auth');
  } catch (err) {
    showToast(err.message || 'Could not delete account');
  }
});
