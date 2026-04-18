import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getDatabase, ref, set, onValue, onDisconnect, update, remove } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-database.js";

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

// DOM Elements
const welcomeModal = document.getElementById('welcomeModal');
const userNameInput = document.getElementById('userName');
const joinBtn = document.getElementById('joinBtn');
const roomContainer = document.getElementById('roomContainer');
const usersContainer = document.getElementById('usersContainer');

// Local state
const myUserId = 'user_' + Math.random().toString(36).substr(2, 9);
let myName = '';
let myEmoji = '🐶'; // Default
let isJoined = false;
let isPlaced = false;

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

        setupRoomListeners();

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
        if (!isJoined || isPlaced) return;
        isPlaced = true;
        update(ref(database, `study_room_users/${myUserId}/placed`), {
            x: e.clientX,
            y: e.clientY
        });
    });

    // Right click anywhere to Recall
    document.addEventListener('contextmenu', (e) => {
        if (!isJoined || !isPlaced) return;
        e.preventDefault();
        recallSticker();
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

        // Feature: Hide mouse moving sticker if the user has placed their sticker!
        if (data.cursor && !data.placed) {
            renderedElements[id].cursor = updateDOMElement(
                renderedElements[id].cursor, 
                id, data, data.cursor, 'moving'
            );
        } else if (renderedElements[id].cursor) {
            renderedElements[id].cursor.remove();
            renderedElements[id].cursor = null;
        }

        // Render Placed Element
        if (data.placed) {
            renderedElements[id].placed = updateDOMElement(
                renderedElements[id].placed, 
                id, data, data.placed, 'placed'
            );
        } else if (renderedElements[id].placed) {
            renderedElements[id].placed.remove();
            renderedElements[id].placed = null;
        }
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
    el.style.left = `${pos.x}px`;
    el.style.top = `${pos.y}px`;
    
    // Prevent nameTag from being overwritten by textContent assignments on subsequent runs 
    // by only setting textContent on first load. Wait, textContent overwrites children!
    // We should fix this. If we need to update emoji, we can find the node.
    // Instead of el.textContent, we should create a span.
    
    return el;
}
