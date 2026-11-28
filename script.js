// ==========================================
// AURA — PERSONAL INTELLIGENCE
// Created & Owned by Dhwani Baruwala
// ==========================================

const CONFIG = {
  assistantName: "AURA",
  creatorName: "Dhwani Baruwala",
  userName: "Dhwani",
  responseDelay: 850,
  autoSpeak: false
};

const $ = (selector) => document.querySelector(selector);

const input = $("#messageInput");
const messages = $("#messages");
const orb = $("#auraOrb");
const heroStatus = $("#heroStatus");
const heroCaption = $("#heroCaption");

let recognition = null;
let isSpeaking = false;

function updateDate() {
  const now = new Date();
  $("#dateChip").textContent =
    now.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "2-digit",
      month: "short"
    }).toUpperCase() + " · TODAY";
}

updateDate();

function showToast(text) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

function addMessage(text, sender = "assistant") {
  const row = document.createElement("div");
  row.className = "message " + (sender === "user" ? "user-message" : "assistant-message");

  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = sender === "user" ? "D" : "✳";

  const content = document.createElement("div");
  content.className = "message-content";

  const name = document.createElement("div");
  name.className = "message-name";
  name.textContent = sender === "user" ? "YOU" : `${CONFIG.assistantName} · BY DB`;

  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  bubble.textContent = text;

  const time = document.createElement("div");
  time.className = "message-time";
  time.textContent = new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  content.append(name, bubble, time);
  row.append(avatar, content);

  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;

  return row;
}

function generateResponse(message) {
  const text = message.toLowerCase();

  if (
    text.includes("creator") ||
    text.includes("owner") ||
    text.includes("made you") ||
    text.includes("built you") ||
    text.includes("created") ||
    text.includes("developer") ||
    text.includes("dhwani")
  ) {
    return `${CONFIG.assistantName} is an original personal intelligence product designed, engineered, and owned by ${CONFIG.creatorName}. Every detail of this interface was crafted to blend calm aesthetics with smart interaction. ✨`;
  }

  if (/\b(hi|hello|hey|hii)\b/.test(text)) {
    return `Hello! ✨ Welcome to ${CONFIG.assistantName}, created by ${CONFIG.creatorName}. What are we exploring today?`;
  }

  if (text.includes("your name") || text.includes("who are you")) {
    return `I'm ${CONFIG.assistantName}, a personal intelligence companion created and owned by ${CONFIG.creatorName}. I'm here to help you explore ideas, organize thoughts, and build something extraordinary.`;
  }

  if (text.includes("time") || text.includes("date")) {
    return `Your current local time is ${new Date().toLocaleTimeString()}. Today's date is ${new Date().toDateString()}.`;
  }

  if (
    text.includes("ece") ||
    text.includes("electronics") ||
    text.includes("embedded") ||
    text.includes("iot")
  ) {
    return `Here are three engineering project directions:
1. Smart IoT monitoring system with a live dashboard.
2. TinyML-based predictive maintenance.
3. Wireless sensor network with real-time visualization.
Tip: Combine reliable hardware, clean firmware, and an intuitive interface. ✨`;
  }

  if (text.includes("project") || text.includes("idea")) {
    return `Let's think beyond ordinary projects:
✦ An interactive AI productivity dashboard.
✦ A calm smart-environment control interface.
✦ A real-time sensor telemetry experience.
The strongest project looks refined AND solves a real problem.`;
  }

  if (text.includes("motivat") || text.includes("sad")) {
    return `A small reminder: you don't have to figure everything out today. Focus on the next clear step, stay consistent, and build momentum. ✨`;
  }

  if (text.includes("joke") || text.includes("funny")) {
    return `Why do programmers prefer dark mode? Because light attracts bugs! 😄`;
  }

  if (text.includes("plan") || text.includes("schedule") || text.includes("productive")) {
    return `Here is a focused daily rhythm:
09:00 — Pick your top priority.
09:15 — Deep work block.
09:40 — Short reset break.
09:50 — Continue main task.
10:20 — Review progress and plan the next block.
Finish one meaningful task before starting five new ones.`;
  }

  if (text.includes("help") || text.includes("features")) {
    return `Here's what we can explore together:
✦ Study and learning plans
✦ Electronics and technology concepts
✦ Creative project ideas
✦ Productivity and scheduling
✦ Motivation and brainstorming`;
  }

  if (text.includes("thank")) {
    return `You're always welcome! Keep that curiosity alive. ✨`;
  }

  return `That's an interesting thought. Breaking a big idea into smaller parts makes it much easier to test and build. What angle would you like to explore next? (Demo mode · ${CONFIG.assistantName} by ${CONFIG.creatorName})`;
}

function setAssistantState(state) {
  document.body.classList.remove("thinking", "listening");

  if (state) {
    document.body.classList.add(state);
  }

  if (state === "thinking") {
    heroStatus.textContent = "THINKING";
    heroCaption.textContent = "Putting your thoughts together...";
  } else if (state === "listening") {
    heroStatus.textContent = "LISTENING";
    heroCaption.textContent = "I'm all ears. Go ahead.";
  } else {
    heroStatus.textContent = "HERE WITH YOU";
    heroCaption.textContent = "A little curiosity can change everything.";
  }
}

function sendMessage(message) {
  const cleanMessage = message.trim();
  if (!cleanMessage) return;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  addMessage(cleanMessage, "user");
  input.value = "";

  setAssistantState("thinking");

  const typing = document.createElement("div");
  typing.className = "typing";
  typing.textContent = `${CONFIG.assistantName} IS THINKING ···`;
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;

  const delay = CONFIG.responseDelay + Math.min(cleanMessage.length * 9, 900);

  setTimeout(() => {
    typing.remove();
    const reply = generateResponse(cleanMessage);
    addMessage(reply, "assistant");
    setAssistantState("");

    if (CONFIG.autoSpeak) {
      speakResponse(reply);
    }
  }, delay);
}

$("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

document.querySelectorAll(".suggestion-card").forEach((card) => {
  card.addEventListener("click", () => {
    sendMessage(card.dataset.prompt);
    $("#chatCard").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
});

$("#clearBtn").addEventListener("click", () => {
  messages.innerHTML = "";
  addMessage(`A fresh beginning on ${CONFIG.assistantName} (by ${CONFIG.creatorName}). What's on your mind?`);
  setAssistantState("");
  showToast("A fresh conversation has started.");
});

$("#newChatBtn").addEventListener("click", () => {
  $("#clearBtn").click();
  $("#chatCard").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

$("#homeBtn").addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

function speakResponse(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Speech output is not supported here.");
    return;
  }

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-IN";
  speech.rate = 1;
  speech.pitch = 1.05;

  speech.onstart = () => {
    isSpeaking = true;
    heroStatus.textContent = "SPEAKING";
  };

  speech.onend = () => {
    isSpeaking = false;
    setAssistantState("");
  };

  window.speechSynthesis.speak(speech);
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function startVoice() {
  if (!SpeechRecognition) {
    showToast("Try Google Chrome for voice input.");
    return;
  }

  if (recognition) {
    try {
      recognition.stop();
    } catch (error) {}
  }

  recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    setAssistantState("listening");
    showToast("Listening... Speak now.");
  };

  recognition.onresult = (event) => {
    const spokenText = event.results[0][0].transcript;
    setAssistantState("");
    sendMessage(spokenText);
  };

  recognition.onerror = (event) => {
    setAssistantState("");
    showToast("Voice input error: " + event.error);
  };

  recognition.onend = () => {
    if (document.body.classList.contains("listening")) {
      setAssistantState("");
    }
  };

  try {
    recognition.start();
  } catch (error) {
    showToast("Please check microphone permissions.");
  }
}

$("#micBtn").addEventListener("click", startVoice);
$("#voiceBtn").addEventListener("click", startVoice);

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    input.focus();
  }

  if (event.key === "Escape") {
    input.blur();
  }
});

console.log(
  `%c ${CONFIG.assistantName} — CREATED & OWNED BY ${CONFIG.creatorName.toUpperCase()} `,
  "background:#a99ae9;color:white;padding:12px;font-size:15px;font-weight:bold"
);