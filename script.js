const users = [
  {
    id: "zoe",
    name: "Zoe",
    lastSeen: 10,
    messages: [
      { text: "Hi Zoe!", from: "them" },
      { text: "Hey! How are you?", from: "me" },
      { text: "I'm good, what about you?", from: "them" },
      { text: "All good here, thanks!", from: "me" },
      { text: "Are you coming to the meetup?", from: "them" },
      { text: "Yes, definitely!", from: "me" },
      { text: "Cool, see you there!", from: "them" }
    ]
  },
  {
    id: "lilly",
    name: "Lilly",
    lastSeen: 60,
    messages: [
      { text: "Hey there 🌴", from: "them" },
      { text: "Hi Lilly! How’s the holiday?", from: "me" },
      { text: "Super relaxing!", from: "them" },
      { text: "Nice, wish I could join.", from: "me" },
      { text: "Next time you should!", from: "them" },
      { text: "Absolutely, count me in!", from: "me" },
      { text: "Yay, let’s plan soon.", from: "them" }
    ]
  },
  {
    id: "joe",
    name: "Joe",
    lastSeen: 2,
    messages: [
      { text: "Yo!", from: "them" },
      { text: "Hey Joe, ready for gaming?", from: "me" },
      { text: "Yeah! Got some new stuff.", from: "them" },
      { text: "Let's start in 10 mins.", from: "me" },
      { text: "Cool, invite the others too.", from: "them" },
      { text: "Will do.", from: "me" },
      { text: "See you online.", from: "them" }
    ]
  },
  {
    id: "mike",
    name: "Mike",
    lastSeen: 0,
    messages: [
      { text: "Hey!", from: "them" },
      { text: "Hi Mike!", from: "me" },
      { text: "Did you finish the homework?", from: "them" },
      { text: "Almost done.", from: "me" },
      { text: "Cool, let's review together.", from: "them" },
      { text: "Sure, ping me later.", from: "me" },
      { text: "Will do.", from: "them" }
    ]
  },
  {
    id: "sara",
    name: "Sara",
    lastSeen: 5,
    messages: [
      { text: "Hi!", from: "them" },
      { text: "Hey Sara!", from: "me" },
      { text: "Wanna grab coffee?", from: "them" },
      { text: "Yeah, let's go!", from: "me" },
      { text: "When are you free?", from: "them" },
      { text: "Tomorrow afternoon works.", from: "me" },
      { text: "Perfect!", from: "them" }
    ]
  },
  {
    id: "anna",
    name: "Anna",
    lastSeen: 0,
    messages: [
      { text: "Hello!", from: "them" },
      { text: "Hi Anna!", from: "me" },
      { text: "Are you joining the event?", from: "them" },
      { text: "Yes, can't wait.", from: "me" },
      { text: "Awesome!", from: "them" },
      { text: "See you there.", from: "me" },
      { text: "See ya!", from: "them" }
    ]
  },
  {
    id: "tom",
    name: "Tom",
    lastSeen: 12,
    messages: [
      { text: "Yo!", from: "them" },
      { text: "Hey Tom!", from: "me" },
      { text: "Game night tonight?", from: "them" },
      { text: "For sure!", from: "me" },
      { text: "Bring snacks!", from: "them" },
      { text: "Got it.", from: "me" },
      { text: "See you.", from: "them" }
    ]
  },
  {
    id: "kate",
    name: "Kate",
    lastSeen: 0,
    messages: [
      { text: "Hi!", from: "them" },
      { text: "Hey Kate!", from: "me" },
      { text: "Movie tonight?", from: "them" },
      { text: "Count me in!", from: "me" },
      { text: "Which movie?", from: "them" },
      { text: "The new sci-fi one.", from: "me" },
      { text: "Cool!", from: "them" }
    ]
  },
  {
    id: "leo",
    name: "Leo",
    lastSeen: 30,
    messages: [
      { text: "Hello!", from: "them" },
      { text: "Hey Leo!", from: "me" },
      { text: "Check out this meme.", from: "them" },
      { text: "🤣 Haha good one!", from: "me" },
      { text: "Sharing more later.", from: "them" },
      { text: "Can't wait.", from: "me" },
      { text: "See ya!", from: "them" }
    ]
  },
  {
    id: "mia",
    name: "Mia",
    lastSeen: 0,
    messages: [
      { text: "Hey!", from: "them" },
      { text: "Hi Mia!", from: "me" },
      { text: "Let's meet up.", from: "them" },
      { text: "Sure, when?", from: "me" },
      { text: "This weekend?", from: "them" },
      { text: "Perfect, see you!", from: "me" },
      { text: "Yay!", from: "them" }
    ]
  }
];

const chatList = document.getElementById("chatList");
const chatBox = document.getElementById("chatBox");
const messagesBox = document.getElementById("messages");
const input = document.getElementById("messageInput");

let currentUser = null;

function renderList(filter = "") {
  chatList.innerHTML = "";
  users
    .filter(u => u.name.toLowerCase().includes(filter))
    .slice(0, 10)
    .forEach(user => {
      const li = document.createElement("li");
      const statusText = user.lastSeen === 0 ? "Online" : `Last seen ${user.lastSeen} mins ago`;
      li.innerHTML = `
        <div class="avatar">${user.name[0]}</div>
        <div class="chat-info">
          <h4>${user.name}</h4>
          <p>${statusText}</p>
        </div>
      `;
      li.onclick = () => openChat(user);
      chatList.appendChild(li);
    });
}

function openChat(user) {
  currentUser = user;
  chatBox.classList.remove("hidden");
  document.getElementById("chatName").innerText = user.name;
  document.getElementById("chatStatus").innerText = user.lastSeen === 0 ? "Online" : `Last seen ${user.lastSeen} mins ago`;
  document.getElementById("chatAvatar").innerText = user.name[0];
  renderMessages();
}

function renderMessages() {
  messagesBox.innerHTML = "";
  currentUser.messages.forEach(m => {
    const div = document.createElement("div");
    div.className = `msg ${m.from === "me" ? "right" : "left"}`;
    div.innerText = m.text;
    messagesBox.appendChild(div);
  });
  messagesBox.scrollTop = messagesBox.scrollHeight;
}

input.addEventListener("keydown", e => {
  if (e.key === "Enter" && input.value.trim()) {
    currentUser.messages.push({ text: input.value, from: "me" });
    input.value = "";
    renderMessages();
  }
});

document.getElementById("searchInput").addEventListener("input", e => {
  renderList(e.target.value.toLowerCase());
});

renderList();
