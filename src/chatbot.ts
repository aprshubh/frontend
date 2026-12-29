
import "./chatbot.css";

const chatbotHTML = `
    <button class="navi-launcher" id="naviLauncher" aria-label="Open NAVI assistant">
        <i class="fa-solid fa-robot"></i>
        <span class="navi-online-dot"></span>
    </button>

    <section class="navi-window" id="naviWindow">
        <div class="navi-header">
            <div class="navi-profile">
                <div class="navi-avatar">
                    <i class="fa-solid fa-leaf"></i>
                </div>
                <div>
                    <h3>NAVI Assistant</h3>
                    <p><span></span> NAVYAROOP Virtual Assistant</p>
                </div>
            </div>

            <button id="naviClose" class="navi-close" aria-label="Close chatbot">
                <i class="fa-solid fa-xmark"></i>
            </button>
        </div>

        <div class="navi-messages" id="naviMessages">
            <div class="navi-message bot">
                <div class="message-avatar"><i class="fa-solid fa-leaf"></i></div>
                <div class="message-bubble">
                    Hello! I am NAVI, your NAVYAROOP assistant.
                    <br><br>
                    I can help you understand our e-waste management project,
                    its AI modules and workflow. What would you like to know?
                </div>
            </div>

            <div class="navi-quick-actions">
                <button data-question="What is NAVYAROOP?">What is NAVYAROOP?</button>
                <button data-question="Explain the six modules">Explain the six modules</button>
                <button data-question="How does e-waste identification work?">E-waste identification</button>
            </div>
        </div>

        <form class="navi-input-area" id="naviForm">
            <input
                type="text"
                id="naviInput"
                placeholder="Ask me something..."
                autocomplete="off"
                required
            >
            <button type="submit" aria-label="Send message">
                <i class="fa-solid fa-paper-plane"></i>
            </button>
        </form>

        <div class="navi-disclaimer">
            Demo assistant · AI service will be connected in the next phase
        </div>
    </section>
`;

if (!document.getElementById("naviWindow")) {
    document.body.insertAdjacentHTML("beforeend", chatbotHTML);
}

const launcher = document.getElementById("naviLauncher");
const windowElement = document.getElementById("naviWindow");
const closeButton = document.getElementById("naviClose");
const form = document.getElementById("naviForm") as HTMLFormElement | null;
const input = document.getElementById("naviInput") as HTMLInputElement | null;
const messages = document.getElementById("naviMessages");

launcher?.addEventListener("click", () => {
    windowElement?.classList.toggle("open");
});

closeButton?.addEventListener("click", () => {
    windowElement?.classList.remove("open");
});

function addMessage(message: string, type: "bot" | "user") {
    if (!messages) return;

    const messageElement = document.createElement("div");
    messageElement.className = `navi-message ${type}`;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.innerHTML = type === "bot"
        ? '<i class="fa-solid fa-leaf"></i>'
        : '<i class="fa-solid fa-user"></i>';

    const bubble = document.createElement("div");
    bubble.className = "message-bubble";
    bubble.textContent = message;

    messageElement.appendChild(avatar);
    messageElement.appendChild(bubble);

    messages.appendChild(messageElement);
    messages.scrollTop = messages.scrollHeight;
}

function getDemoReply(question: string): string {
    const q = question.toLowerCase();

    if (q.includes("navyaroop") || q.includes("what is")) {
        return "NAVYAROOP is an AI-powered e-waste management project focused on identifying, classifying and supporting the intelligent segregation of electronic waste.";
    }

    if (q.includes("six") || q.includes("module")) {
        return "The proposed framework includes six modules: 1. E-Waste Identification, 2. E-Waste Classification, 3. Component Detection, 4. Material Identification, 5. Reusability Assessment and 6. Intelligent Segregation.";
    }

    if (q.includes("identification") || q.includes("model 1")) {
        return "The first model focuses on binary identification: distinguishing E-waste from normal waste using a hybrid deep-learning approach. It combines EfficientNetV2-S and ConvNeXtV2-Atto with learnable weighted feature fusion. Grad-CAM is used for explainability.";
    }

    if (q.includes("grad") || q.includes("explain")) {
        return "Grad-CAM helps visualize the image regions that influence a model's prediction. It supports interpretation of the E-waste identification model.";
    }

    if (q.includes("workflow") || q.includes("how does")) {
        return "The proposed workflow begins with image input, followed by E-waste identification. Further classification, component and material analysis, reusability assessment and segregation are planned as subsequent modules.";
    }

    if (q.includes("contact") || q.includes("collaboration")) {
        return "For project-related questions or collaboration, please use the Contact Us page. The contact form is currently a frontend preview.";
    }

    return "Thanks for your question! I am currently running in frontend demo mode. The full AI-powered NAVI assistant will be connected with the Python backend in the next phase.";
}

function sendMessage(message: string) {
    const cleanMessage = message.trim();

    if (!cleanMessage) return;

    addMessage(cleanMessage, "user");

    const reply = getDemoReply(cleanMessage);

    window.setTimeout(() => {
        addMessage(reply, "bot");
    }, 400);
}

form?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!input) return;

    sendMessage(input.value);
    input.value = "";
});

document.querySelectorAll<HTMLButtonElement>(".navi-quick-actions button")
    .forEach((button) => {
        button.addEventListener("click", () => {
            const question = button.dataset.question;
            if (question) sendMessage(question);
        });
    });
