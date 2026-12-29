
import "./contact.css";
import "./chatbot";

import { getFooter } from "./components/Footer";

const footerContainer = document.getElementById("footer-container");

if (footerContainer) {
    footerContainer.innerHTML = getFooter();
}

const contactForm = document.getElementById("contactForm") as HTMLFormElement | null;
const formStatus = document.getElementById("formStatus");

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    if (formStatus) {
        formStatus.textContent =
            "Thank you! Your form is working in frontend preview. Actual message delivery will be enabled after backend integration.";

        formStatus.classList.add("success");
    }

    contactForm.reset();
});
