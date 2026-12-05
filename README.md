# ✨ Rambo AI – Your Personal AI Companion

Rambo AI is a locally hosted AI-powered chatbot built using **Java, Spring Boot, Spring AI, and Ollama**. It provides an interactive chat interface where users can communicate with an AI model and receive intelligent responses.

The application uses a locally running LLM, making AI conversations possible without depending on paid cloud AI APIs.

---

## 🚀 Features

- **AI-Powered Conversations:** Chat with an AI assistant powered by a locally hosted language model.
- **Interactive Chat Interface:** Modern, responsive UI with a clean dark theme.
- **AI Thinking Animation:** Animated loading indicator while the backend processes a request.
- **Local LLM Integration:** Uses Ollama to run AI models locally.
- **REST API:** Spring Boot backend exposes an API for processing chat messages.
- **Copy Response:** Easily copy AI-generated responses.
- **Suggested Prompts:** Quick-start prompts to help users begin conversations.
- **Responsive Design:** Chat interface adapts to different screen sizes.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 21 |
| Framework | Spring Boot |
| AI Integration | Spring AI |
| LLM Runtime | Ollama |
| AI Model | Gemma 2B |
| Frontend | HTML5, CSS3, JavaScript |
| Build Tool | Maven |
| IDE | IntelliJ IDEA |

---

## 🏗️ Architecture

```text
          User
           |
           v
   HTML / CSS / JavaScript
           |
           v
      REST API
           |
           v
    Spring Boot Backend
           |
           v
       ChatService
           |
           v
       Spring AI
           |
           v
         Ollama
           |
           v
        Gemma 2B
           |
           v
    AI Generated Response
           |
           v
      Chat Interface
```

---

## 📂 Project Structure

```text
local-ai-chat/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/ram/localaichat/
│       │       ├── config/
│       │       │   └── AiConfig.java
│       │       │
│       │       ├── controller/
│       │       │   └── ChatController.java
│       │       │
│       │       ├── service/
│       │       │   └── ChatService.java
│       │       │
│       │       └── LocalAiChatApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── style.css
│           │   └── script.js
│           │
│           └── application.yml
│
├── pom.xml
└── README.md
```

---

## ⚙️ Prerequisites

Before running the application, make sure you have:

- Java 21 or later
- Maven
- Ollama installed
- IntelliJ IDEA (recommended)

---

## 💻 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/local-ai-chat.git
cd local-ai-chat
```

### 2. Install and configure Ollama

Download Ollama:

https://ollama.com/

### 3. Download the AI model

Open your terminal and execute:

```bash
ollama pull gemma:2b
```

Verify the installed model:

```bash
ollama list
```

### 4. Configure application.yml

Make sure your `src/main/resources/application.yml` contains:

```yaml
spring:
  application:
    name: local-ai-chat

  ai:
    ollama:
      base-url: http://localhost:11434
      chat:
        options:
          model: gemma:2b
          temperature: 0.3
          num-predict: 128

server:
  port: 8080
```

### 5. Run Ollama

Start Ollama and make sure the model is available.

You can test it using:

```bash
ollama run gemma:2b
```

### 6. Run the Spring Boot application

Using Maven:

```bash
mvn spring-boot:run
```

Or run the main application class directly from IntelliJ IDEA.

### 7. Open the application

Visit:

```text
http://localhost:8080
```

Your Rambo AI chatbot is ready!

---

## 🔗 REST API Documentation

### Chat Endpoint

**POST** `/api/chat`

This endpoint accepts a user message and returns an AI-generated response.

**Request Body**

```json
{
  "message": "Explain Java Spring Boot"
}
```

**Response**

```json
{
  "response": "Spring Boot is a Java framework..."
}
```

**Example using cURL**

```bash
curl -X POST http://localhost:8080/api/chat \
-H "Content-Type: application/json" \
-d "{\"message\":\"Hello Rambo AI\"}"
```

---

## 🔐 Privacy & Deployment

- AI inference runs locally through Ollama.
- No paid external AI API is required.
- The application communicates with the local Ollama service.
- The current implementation does not include persistent chat history or user authentication.

---

## 🔮 Future Enhancements

The following features are planned for future versions:

- [ ] Database integration for persistent chat history.
- [ ] Multiple chat sessions and conversation management.
- [ ] Real-time streaming AI responses.
- [ ] Markdown rendering for formatted AI responses.
- [ ] PDF document upload and AI-based question answering (RAG).
- [ ] User authentication and authorization.
- [ ] Chat export functionality.
- [ ] Support for multiple Ollama models.

---

## 👨‍💻 Developer

**Project Name:** Rambo AI  
**Tagline:** Your Personal AI Companion  
**Backend:** Java & Spring Boot  
**AI Integration:** Spring AI + Ollama

---

⭐ If you find this project interesting, consider giving it a star!
