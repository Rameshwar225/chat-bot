
const chatArea = document.getElementById("chatArea");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const welcome = document.getElementById("welcome");

let isLoading = false;
let conversationStarted = false;

// Send message to Spring Boot
async function sendMessage() {

    const message = input.value.trim();

    if (!message || isLoading) return;

    if (!conversationStarted) {
        welcome.style.display = "none";
        conversationStarted = true;
        addRecentChat(message);
    }

    addMessage(message, "user");

    input.value = "";
    input.style.height = "auto";

    isLoading = true;
    sendBtn.disabled = true;

    const loader = addMessage("Thinking...", "assistant");
    loader.querySelector(".message-content").classList.add("typing");

    try {

        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const data = await response.json();

        const content = loader.querySelector(".message-content");

        content.classList.remove("typing");
        content.textContent = data.response || "No response received.";

        // Copy response button
        const copyButton = document.createElement("button");
        copyButton.className = "copy-btn";
        copyButton.textContent = "Copy response";

        copyButton.addEventListener("click", async () => {
            await navigator.clipboard.writeText(content.textContent);
            copyButton.textContent = "Copied!";
            setTimeout(() => {
                copyButton.textContent = "Copy response";
            }, 1500);
        });

        content.appendChild(document.createElement("br"));
        content.appendChild(copyButton);

    } catch (error) {

        const content = loader.querySelector(".message-content");
        content.classList.remove("typing");
        content.textContent =
            "Sorry! Something went wrong. Please check Ollama and Spring Boot.";

        console.error("Chat error:", error);

    } finally {

        isLoading = false;
        sendBtn.disabled = false;
        input.focus();

        chatArea.scrollTop = chatArea.scrollHeight;
    }
}

// Create chat message
function addMessage(text, type) {

    const message = document.createElement("div");
    message.className = `message ${type}`;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = type === "user" ? "A" : "✦";

    const content = document.createElement("div");
    content.className = "message-content";
    content.textContent = text;

    message.appendChild(avatar);
    message.appendChild(content);

    chatArea.appendChild(message);

    chatArea.scrollTop = chatArea.scrollHeight;

    return message;
}

// Add recent chat to sidebar
function addRecentChat(text) {

    const recentChats = document.getElementById("recentChats");

    const empty = recentChats.querySelector(".empty-history");

    if (empty) {
        empty.remove();
    }

    const item = document.createElement("div");
    item.className = "history-item";
    item.textContent = "◈  " + text;

    recentChats.prepend(item);
}

// New chat
document.getElementById("newChat").addEventListener("click", () => {

    if (isLoading) return;

    chatArea.innerHTML = "";
    chatArea.appendChild(welcome);

    welcome.style.display = "block";

    conversationStarted = false;

    input.value = "";
    input.focus();

});

// Send button
sendBtn.addEventListener("click", sendMessage);

// Enter to send
input.addEventListener("keydown", (event) => {

    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }

});

// Auto resize textarea
input.addEventListener("input", () => {

    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 130) + "px";

});

// Suggestion cards
document.querySelectorAll(".suggestion-card").forEach(button => {

    button.addEventListener("click", () => {

        input.value = button.dataset.prompt;
        sendMessage();

    });

});

// Mobile sidebar
document.getElementById("menuBtn").addEventListener("click", () => {

    document.getElementById("sidebar").classList.toggle("open");

});
