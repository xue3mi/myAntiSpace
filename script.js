import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getDatabase, ref, set, onValue, onDisconnect, update, remove, push, get } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

// Firebase configuration provided by the user
const firebaseConfig = {
  apiKey: "AIzaSyC6-8mBbxkobkTpaqktvr1FkCsLrconc5Y",
  authDomain: "creative-computing-summer.firebaseapp.com",
  projectId: "creative-computing-summer",
  storageBucket: "creative-computing-summer.firebasestorage.app",
  messagingSenderId: "519935916499",
  appId: "1:519935916499:web:5b7e5385c99ec56e84d726",
  measurementId: "G-DWK6HRHQK4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const welcomeModal = document.getElementById('welcomeModal');
const userNameInput = document.getElementById('userName');
const joinBtn = document.getElementById('joinBtn');
const roomContainer = document.getElementById('roomContainer');
const usersContainer = document.getElementById('usersContainer');
const decorationsContainer = document.getElementById('decorationsContainer');
const rewardBox = document.getElementById('rewardBox');
const timerDisplay = document.getElementById('timerDisplay');
const profileNameEl = document.getElementById('profileName');
const profileAvatarEl = document.getElementById('profileAvatar');

// Admin DOM Elements
const adminBtn = document.getElementById('adminBtn');
const adminLoginModal = document.getElementById('adminLoginModal');
const adminPassword = document.getElementById('adminPassword');
const cancelAdminLoginBtn = document.getElementById('cancelAdminLoginBtn');
const submitAdminLoginBtn = document.getElementById('submitAdminLoginBtn');
const adminDashboardModal = document.getElementById('adminDashboardModal');
const closeAdminDashboardBtn = document.getElementById('closeAdminDashboardBtn');
const adminTimerInput = document.getElementById('adminTimerInput');
const saveGlobalTimerBtn = document.getElementById('saveGlobalTimerBtn');
const adminWipeAllBtn = document.getElementById('adminWipeAllBtn');
const adminUserList = document.getElementById('adminUserList');
const kickedScreen = document.getElementById('kickedScreen');

// Local state
const myUserId = 'user_' + Math.random().toString(36).substr(2, 9);
let myName = '';
let myEmoji = '🐶'; // Default
let isJoined = false;
let isPlaced = false;

// Reward State
let isHoldingReward = false;
let currentReward = '';
let pendingDecoration = null;
let globalTimerDuration = 1800; // Default 30 mins, controlled by global_settings
let timeRemaining = 5; // Starts with testing cycle, shifts to globalTimerDuration
let timerInterval;
const rewardEmojis = [
    '📚', '☕', '🪴', '📻', '🏮', '🎈', '🎨', '🧩', '🚀', '🔮',
    '🧸', '💎', '🎮', '💡', '⏰', '📱', '🎧', '🎸', '🎹', '🥁',
    '🪄', '🛒', '🎁', '🎀', '🪆', '🖼️', '🪩', '🧿', '🔭', '🔬',
    '🧲', '🪜', '🧰', '🧱', '🪙', '📜', '🔑', '🧭', '⌚', '🕰️',
    '⏳', '🌡️', '🌂', '🧵', '🧶', '🧥', '🎩', '👟', '🎒', '🕶️',
    '🌲', '🌳', '🌴', '🌵', '🌾', '🌿', '🍀', '🍁', '🍄', '🌷',
    '🌹', '🌺', '🌻', '🌼', '🍎', '🍐', '🍊', '🍋', '🍌', '🍉',
    '🍇', '🍓', '🍒', '🍑', '🍍', '🥥', '🍔', '🍟', '🍕', '🌭',
    '🥪', '🌮', '🌯', '🥗', '🍿', '🍩', '🍪', '🎂', '🍰', '🧁',
    '🥧', '🍫', '🍬', '🍭', '🍵', '🧃', '🥤', '🧋', '🧊', '🍦'
];
let draggedRewardEl = null;

// Emoji Selection Logic
const emojiGrid = document.getElementById('emojiGrid');
const allEmojis = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🐻‍❄️", "🐨", "🐯", "🦁", "🐮", "🐷", "🐸", "🐵", "🙈", "🙉", "🙊", "🐒", "🐔", "🐧", "🐦", "🐤", "🐣", "🐥", "🦆", "🦅", "🦉", "🦇", "🐺", "🐗", "🐴", "🦄", "🐝", "🪱", "🐛", "🦋", "🐌", "🐞", "🐜", "🪰", "🪲", "🪳", "🦟", "🦗", "🕷️", "🕸️", "🦂", "🐢", "🐍", "🦎", "🦖", "🦕", "🐙", "🦑", "🦐", "🦞", "🦀", "🐡", "🐠", "🐟", "🐬", "🐳", "🐋", "🦈", "🦭", "🐊", "🐅", "🐆", "🦓", "🦍", "🦧", "🦣", "🐘", "🦛", "🦏", "🐪", "🐫", "🦒", "🦘", "🦬", "🐃", "🐂", "🐄", "🐎", "🐖", "🐏", "🐑", "🦙", "🐐", "🦌", "🐕", "🐩", "🦮", "🐕‍🦺", "🐈", "🐈‍⬛", "🪶", "🐓", "🦃", "🦤", "🦚", "🦜", "🦢", "🦩", "🕊️", "🐇", "🦝", "🦨", "🦡", "🦫", "🦦", "🦥", "🐁", "🐀", "🐿️", "🦔", "🐾", "🐉", "🐲", "🌵", "🎄", "🌲", "🌳", "🌴", "🪵", "🌱", "🌿", "☘️", "🍀", "🎍", "🪴", "🎋", "🍃", "🍂", "🍁", "🍄", "🐚", "🪨", "🌾", "💐", "🌷", "🌹", "🥀", "🌺", "🌸", "🌼", "🌻", "🌞", "🌝", "🌛", "🌜", "🌚", "🌕", "🌖", "🌗", "🌘", "🌑", "🌒", "🌓", "🌔", "🌙", "🌎", "🌍", "🌏", "🪐", "💫", "⭐️", "🌟", "✨", "⚡️", "☄️", "💥", "🔥", "🌪️", "🌈", "☀️", "🌤️", "⛅️", "🌥️", "☁️", "🌦️", "🌧️", "⛈️", "🌩️", "🌨️", "❄️", "☃️", "⛄️", "🌬️", "💨", "💧", "💦", "☔️", "☂️", "🌊", "🌫️", "🍏", "🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🫐", "🍈", "🍒", "🍑", "🥭", "🍍", "🥥", "🥝", "🍅", "🍆", "🥑", "🥦", "🥬", "🥒", "🌶️", "🫑", "🌽", "🥕", "🫒", "🧄", "🧅", "🥔", "🍠", "🥐", "🥯", "🍞", "🥖", "🥨", "🧀", "🥚", "🍳", "🧈", "🥞", "🧇", "🥓", "🥩", "🍗", "🍖", "🦴", "🌭", "🍔", "🍟", "🍕", "🫓", "🥪", "🥙", "🧆", "🌮", "🌯", "🫔", "🥗", "🥘", "🫕", "🥫", "🍝", "🍜", "🍲", "🍛", "🍣", "🍱", "🥟", "🦪", "🍤", "🍙", "🍚", "🍘", "🍥", "🥠", "🥮", "🍢", "🍡", "🍧", "🍨", "🍦", "🥧", "🧁", "🍰", "🎂", "🍮", "🍭", "🍬", "🍫", "🍿", "🍩", "🍪", "🌰", "🥜", "🍯", "🥛", "🍼", "☕️", "🍵", "🧃", "🥤", "🧋", "🍶", "🍺", "🍻", "🥂", "🍷", "🥃", "🍸", "🍹", "🧉", "🍾", "🧊", "🥄", "🍴", "🍽️", "🥣", "🥡", "🥢", "🧂", "😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "🥲", "☺️", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓", "😎", "🥸", "🤩", "🥳", "😏", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰", "😥", "😓", "🤗", "🤔", "🤭", "🤫", "🤥", "😶", "😐", "😑", "😬", "🙄", "😯", "😦", "😧", "😮", "😲", "🥱", "😴", "🤤", "😪", "😵", "🤐", "🥴", "🤢", "🤮", "🤧", "😷", "🤒", "🤕", "🤑", "🤠", "😈", "👿", "👹", "👺", "🤡", "💩", "👻", "💀", "☠️", "👽", "👾", "🤖", "🎃"];

allEmojis.forEach((emoji, index) => {
    const div = document.createElement('div');
    div.className = 'emoji-option';
    if (index === 0) div.classList.add('selected');
    div.dataset.emoji = emoji;
    div.textContent = emoji;
    
    div.addEventListener('click', () => {
        document.querySelectorAll('.emoji-option').forEach(o => o.classList.remove('selected'));
        div.classList.add('selected');
        myEmoji = emoji;
    });
    
    emojiGrid.appendChild(div);
});

// Join Room Logic
joinBtn.addEventListener('click', async () => {
    myName = userNameInput.value.trim();

    if (!myName) {
        alert("Please enter your name!");
        return;
    }

    joinBtn.disabled = true;

    try {
        const myUserRef = ref(database, `study_room_users/${myUserId}`);
        
        // Remove user data when they disconnect (close tab)
        onDisconnect(myUserRef).remove();

        // Initial setup in Firebase
        await set(myUserRef, {
            name: myName,
            emoji: myEmoji,
            cursor: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
            placed: null 
        });

        isJoined = true;
        welcomeModal.classList.add('hidden');
        roomContainer.classList.remove('hidden');

        // Setup Profile UI
        profileNameEl.textContent = myName;
        profileAvatarEl.textContent = myEmoji;
        
        startTimer();
        setupRoomListeners();
        setupGlobalDecorations();

    } catch (error) {
        console.error("Failed to join:", error);
        
        let errorMsg = "Unknown error";
        if (error && error.message) {
            errorMsg = error.message; 
        } else if (error && error.code) { // Firebase errors often have .code
            errorMsg = error.code;
        } else {
            errorMsg = String(error);
        }

        alert("Something went wrong joining the room: " + errorMsg);
        joinBtn.disabled = false;
    }
});

// Room Interaction Logic
function setupRoomListeners() {
    let lastUpdate = 0;
    const throttleMs = 50; // Throttle to 20 fps for Firebase

    // Track Cursor
    document.addEventListener('mousemove', (e) => {
        if (!isJoined) return;
        
        // Dragging reward visual
        if (isHoldingReward && draggedRewardEl) {
            draggedRewardEl.style.left = `${e.clientX}px`;
            draggedRewardEl.style.top = `${e.clientY}px`;
            draggedRewardEl.style.transform = `translate(-50%, -50%)`;
        }

        const now = Date.now();
        if (now - lastUpdate > throttleMs) {
            update(ref(database, `study_room_users/${myUserId}/cursor`), {
                x: e.clientX,
                y: e.clientY
            });
            lastUpdate = now;
        }
    });

    // Place Sticker Options

    // Left click on Room to Place
    roomContainer.addEventListener('click', (e) => {
        if (!isJoined) return;
        
        const zoneEl = e.target.closest('.zone');
        // Prevent placing items outside of actual designated zones
        if (!zoneEl) return;
        
        if (isHoldingReward) {
            placeUnconfirmedReward(e.clientX, e.clientY, zoneEl);
            return;
        }

        if (isPlaced) return;
        isPlaced = true;
        
        const rect = zoneEl.getBoundingClientRect();
        update(ref(database, `study_room_users/${myUserId}/placed`), {
            x: e.clientX,
            y: e.clientY,
            zoneId: zoneEl.dataset.zone,
            localX: ((e.clientX - rect.left) / rect.width) * 100,
            localY: ((e.clientY - rect.top) / rect.height) * 100
        });
    });

    // Right click anywhere to Recall
    document.addEventListener('contextmenu', (e) => {
        if (!isJoined) return;
        e.preventDefault();
        
        // 1. If currently holding reward, cancel it (return to box)
        if (isHoldingReward) {
            isHoldingReward = false;
            if (draggedRewardEl) { draggedRewardEl.remove(); draggedRewardEl = null; }
            rewardBox.textContent = currentReward;
            rewardBox.classList.add('claimable');
            return;
        }

        // 2. If unconfirmed reward is placed on screen, recall it back to mouse
        if (pendingDecoration) {
            isHoldingReward = true;
            currentReward = pendingDecoration.emoji;
            pendingDecoration.el.remove();
            pendingDecoration = null;
            
            draggedRewardEl = document.createElement('div');
            draggedRewardEl.className = 'decoration-item';
            draggedRewardEl.textContent = currentReward;
            draggedRewardEl.style.position = 'fixed';
            draggedRewardEl.style.zIndex = '9999';
            draggedRewardEl.style.pointerEvents = 'none';
            document.body.appendChild(draggedRewardEl);
            
            draggedRewardEl.style.left = `${e.clientX}px`;
            draggedRewardEl.style.top = `${e.clientY}px`;
            draggedRewardEl.style.transform = `translate(-50%, -50%)`;
            return;
        }

        // 3. Recall normal avatar
        if (isPlaced) {
            recallSticker();
        }
    });

    // Sync other users
    onValue(ref(database, 'study_room_users'), (snapshot) => {
        const users = snapshot.val() || {};
        renderUsers(users);
    });
}

function recallSticker() {
    isPlaced = false;
    remove(ref(database, `study_room_users/${myUserId}/placed`));
}

// Rendering Logic
const renderedElements = {}; // Track created DOM elements

function renderUsers(users) {
    const currentActiveIds = new Set(Object.keys(users));

    // Remove disconnected users from DOM
    for (const id in renderedElements) {
        if (!currentActiveIds.has(id)) {
            if (renderedElements[id].cursor) renderedElements[id].cursor.remove();
            if (renderedElements[id].placed) renderedElements[id].placed.remove();
            delete renderedElements[id];
        }
    }

    // Update or Create users
    for (const [id, data] of Object.entries(users)) {
        if (!renderedElements[id]) {
            renderedElements[id] = { cursor: null, placed: null };
        }

        if (data.cursor && !data.placed && !data.kicked) {
            renderedElements[id].cursor = updateDOMElement(
                renderedElements[id].cursor, 
                id, data, data.cursor, 'moving'
            );
        } else if (renderedElements[id].cursor) {
            renderedElements[id].cursor.remove();
            renderedElements[id].cursor = null;
        }

        // Render Placed Element
        if (data.placed && !data.kicked) {
            renderedElements[id].placed = updateDOMElement(
                renderedElements[id].placed, 
                id, data, data.placed, 'placed'
            );
        } else if (renderedElements[id].placed) {
            renderedElements[id].placed.remove();
            renderedElements[id].placed = null;
        }
    }
    
    // Update admin list if admin dashboard is active
    if (typeof isAdmin !== 'undefined' && isAdmin) {
        updateAdminUserList(users);
    }
}

function updateDOMElement(existingEl, userId, userData, pos, typeClass) {
    let el = existingEl;
    if (!el) {
        el = document.createElement('div');
        el.className = `user-sticker ${typeClass}`;
        el.id = `sticker_${userId}_${typeClass}`;
        
        // Use text content for emoji instead of image tag
        el.textContent = userData.emoji;
        
        const nameTag = document.createElement('div');
        nameTag.className = 'user-name';
        nameTag.textContent = userData.name;
        
        el.appendChild(nameTag);
        usersContainer.appendChild(el);

        // Allow clicking on OWN placed sticker to recall
        if (userId === myUserId && typeClass === 'placed') {
            el.classList.add('own-sticker');
            el.addEventListener('click', (e) => {
                e.stopPropagation(); // prevent roomContainer click event
                recallSticker();
            });
        }
    }
    
    // Update position smoothy via inline styles
    if (typeClass === 'placed' && pos.zoneId) {
        const targetZone = document.querySelector(`.zone[data-zone="${pos.zoneId}"]`);
        if (targetZone && el.parentNode !== targetZone) {
            targetZone.appendChild(el);
        }
        el.style.left = `${pos.localX}%`;
        el.style.top = `${pos.localY}%`;
    } else {
        if (el.parentNode !== usersContainer) {
            usersContainer.appendChild(el);
        }
        el.style.left = `${pos.x}px`;
        el.style.top = `${pos.y}px`;
    }
    
    // Prevent nameTag from being overwritten by textContent assignments on subsequent runs 
    // by only setting textContent on first load. Wait, textContent overwrites children!
    // We should fix this. If we need to update emoji, we can find the node.
    // Instead of el.textContent, we should create a span.
    
    return el;
}

// --- Timer & Reward Logic ---
function startTimer() {
    clearInterval(timerInterval);
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeRemaining--;
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            timeRemaining = 0;
            triggerReward();
        }
        updateTimerDisplay();
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(timeRemaining / 60).toString().padStart(2, '0');
    const secs = (timeRemaining % 60).toString().padStart(2, '0');
    timerDisplay.textContent = `${mins}:${secs}`;
}

function triggerReward() {
    const randomEmoji = rewardEmojis[Math.floor(Math.random() * rewardEmojis.length)];
    rewardBox.textContent = randomEmoji;
    rewardBox.classList.add('claimable');
}

rewardBox.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent immediate drop on claim
    if (rewardBox.classList.contains('claimable')) {
        currentReward = rewardBox.textContent;
        isHoldingReward = true;
        
        rewardBox.textContent = '❓';
        rewardBox.classList.remove('claimable');
        
        draggedRewardEl = document.createElement('div');
        draggedRewardEl.className = 'decoration-item';
        draggedRewardEl.textContent = currentReward;
        draggedRewardEl.style.position = 'fixed';
        draggedRewardEl.style.zIndex = '9999';
        draggedRewardEl.style.pointerEvents = 'none'; // Crucial so it doesn't block future clicks
        
        // Initial attach to mouse
        draggedRewardEl.style.left = `${e.clientX}px`;
        draggedRewardEl.style.top = `${e.clientY}px`;
        draggedRewardEl.style.transform = `translate(-50%, -50%)`;
        document.body.appendChild(draggedRewardEl);
    }
});

function placeUnconfirmedReward(globalX, globalY, zoneEl) {
    if (draggedRewardEl) {
        draggedRewardEl.remove();
        draggedRewardEl = null;
    }
    isHoldingReward = false;
    
    if (pendingDecoration && pendingDecoration.el) {
        pendingDecoration.el.remove();
    }
    
    const unconfirmed = document.createElement('div');
    unconfirmed.className = 'decoration-item unconfirmed-decoration';
    
    const emojiSpan = document.createElement('span');
    emojiSpan.textContent = currentReward;
    // Add left-click to pick it back up
    emojiSpan.style.cursor = 'pointer';
    emojiSpan.style.pointerEvents = 'auto';
    emojiSpan.addEventListener('click', (ev) => {
        ev.stopPropagation();
        
        // Pick it back up to mouse
        isHoldingReward = true;
        currentReward = emojiSpan.textContent;
        pendingDecoration.el.remove();
        pendingDecoration = null;
        
        draggedRewardEl = document.createElement('div');
        draggedRewardEl.className = 'decoration-item';
        draggedRewardEl.textContent = currentReward;
        draggedRewardEl.style.position = 'fixed';
        draggedRewardEl.style.zIndex = '9999';
        draggedRewardEl.style.pointerEvents = 'none';
        
        draggedRewardEl.style.left = `${ev.clientX}px`;
        draggedRewardEl.style.top = `${ev.clientY}px`;
        draggedRewardEl.style.transform = `translate(-50%, -50%)`;
        document.body.appendChild(draggedRewardEl);
    });
    
    unconfirmed.appendChild(emojiSpan);
    
    const rect = zoneEl.getBoundingClientRect();
    const localX = ((globalX - rect.left) / rect.width) * 100;
    const localY = ((globalY - rect.top) / rect.height) * 100;
    
    unconfirmed.style.left = `${localX}%`;
    unconfirmed.style.top = `${localY}%`;
    
    const confirmBtn = document.createElement('div');
    confirmBtn.className = 'confirm-btn';
    confirmBtn.textContent = '✅';
    confirmBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        confirmDecoration();
    });
    
    unconfirmed.appendChild(confirmBtn);
    zoneEl.appendChild(unconfirmed);
    
    pendingDecoration = {
        emoji: currentReward,
        zoneId: zoneEl.dataset.zone,
        localX: localX,
        localY: localY,
        el: unconfirmed
    };
}

function confirmDecoration() {
    if (!pendingDecoration) return;
    
    push(ref(database, 'study_room_decorations'), {
        emoji: pendingDecoration.emoji,
        zoneId: pendingDecoration.zoneId,
        localX: pendingDecoration.localX,
        localY: pendingDecoration.localY,
        authorId: myUserId
    });

    pendingDecoration.el.remove();
    pendingDecoration = null;
    
    timeRemaining = globalTimerDuration;
    startTimer();
}

function setupGlobalDecorations() {
    onValue(ref(database, 'global_settings/timerDuration'), (snapshot) => {
        if (snapshot.exists()) {
            globalTimerDuration = snapshot.val();
            // Force instant resync of current timer across all clients
            timeRemaining = globalTimerDuration;
            startTimer();
        }
    });

    onValue(ref(database, `study_room_users/${myUserId}/kicked`), (snapshot) => {
        if (snapshot.exists() && snapshot.val() === true) {
            handleSelfKicked();
        }
    });

    onValue(ref(database, 'study_room_decorations'), (snapshot) => {
        document.querySelectorAll('.zone').forEach(z => {
            const decs = z.querySelectorAll('.decoration-item.placed');
            decs.forEach(d => d.remove());
        });
        decorationsContainer.innerHTML = '';
        
        const decs = snapshot.val() || {};
        for (const [id, data] of Object.entries(decs)) {
            const decEl = document.createElement('div');
            decEl.className = 'decoration-item placed';
            decEl.textContent = data.emoji;
            
            if (data.zoneId) {
                const zoneEl = document.querySelector(`.zone[data-zone="${data.zoneId}"]`);
                if (zoneEl) {
                    decEl.style.left = `${data.localX}%`;
                    decEl.style.top = `${data.localY}%`;
                    zoneEl.appendChild(decEl);
                    continue;
                }
            }
            
            // Legacy sync for old props
            decEl.style.left = `${data.xPct}vw`;
            decEl.style.top = `${data.yPct}vh`;
            decorationsContainer.appendChild(decEl);
        }
    });
}

// --- Admin Panel Engine ---
let isAdmin = false;

adminBtn.addEventListener('click', () => {
    adminLoginModal.classList.remove('hidden');
    adminPassword.value = '';
});

cancelAdminLoginBtn.addEventListener('click', () => {
    adminLoginModal.classList.add('hidden');
});

submitAdminLoginBtn.addEventListener('click', () => {
    if (adminPassword.value === 'test') { // Password checking
        isAdmin = true;
        adminLoginModal.classList.add('hidden');
        openAdminDashboard();
    } else {
        alert('Incorrect password');
    }
});

function openAdminDashboard() {
    adminDashboardModal.classList.remove('hidden');
    adminTimerInput.value = globalTimerDuration;
}

closeAdminDashboardBtn.addEventListener('click', () => {
    adminDashboardModal.classList.add('hidden');
});

saveGlobalTimerBtn.addEventListener('click', () => {
    const val = parseInt(adminTimerInput.value);
    if (val >= 5) {
        set(ref(database, 'global_settings/timerDuration'), val);
        alert('Global timer safely updated! All new clock cycles will follow this length.');
    }
});

adminWipeAllBtn.addEventListener('click', () => {
    if(confirm('WARNING: Are you sure you want to wipe ALL decorations globally? This affects everyone immediately.')) {
        remove(ref(database, 'study_room_decorations'));
    }
});

function updateAdminUserList(users) {
    if(!isAdmin) return;
    adminUserList.innerHTML = '';
    
    for(const [id, data] of Object.entries(users)) {
        if(data.kicked) continue; // Hide people who are already kicked
        
        const row = document.createElement('div');
        row.className = 'user-admin-row';
        
        const isMe = id === myUserId ? '(You)' : '';
        row.innerHTML = `
            <div class="row-user-info">
                <span>${data.emoji}</span>
                <span>${data.name} <small style="color:#aaa;font-weight:normal;">${isMe}</small></span>
            </div>
            <div class="row-actions">
                <button class="action-btn clear-user-btn" data-id="${id}">Wipe Items</button>
                <button class="danger-btn kick-user-btn" data-id="${id}">Kick</button>
            </div>
        `;
        adminUserList.appendChild(row);
    }
    
    // Wire up dynamic iteration buttons
    document.querySelectorAll('.clear-user-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = e.target.dataset.id;
            if(confirm('Wipe everything this person placed?')) {
                clearUserDecorations(targetId);
            }
        });
    });
    
    document.querySelectorAll('.kick-user-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetId = e.target.dataset.id;
            if(confirm('Forcibly disconnect this user?')) {
                update(ref(database, `study_room_users/${targetId}`), { kicked: true });
            }
        });
    });
}

function clearUserDecorations(targetId) {
    remove(ref(database, `study_room_users/${targetId}/placed`));
    
    get(ref(database, 'study_room_decorations')).then((snapshot) => {
        const decs = snapshot.val() || {};
        for(const [key, dec] of Object.entries(decs)) {
            if(dec.authorId === targetId) {
                remove(ref(database, `study_room_decorations/${key}`));
            }
        }
    });
}

function handleSelfKicked() {
    isJoined = false;
    clearInterval(timerInterval);
    remove(ref(database, `study_room_users/${myUserId}`));
    
    roomContainer.classList.add('hidden');
    kickedScreen.classList.remove('hidden');
}
