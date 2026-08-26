// Create the header and navigation bar
const header = document.createElement("header");
header.classList.add("main-header", "flex");

const logo = document.createElement("div");
logo.classList.add("logo");
logo.textContent = "MyPortfolio";

const nav = document.createElement("nav");
nav.classList.add("gap-24", "flex");

const navLinks = [
  { text: "Home", href: "#hero" },
  { text: "About", href: "#about" },
  { text: "Skills", href: "#skills" },
  { text: "Education", href: "#education" },
  { text: "Hobbies", href: "#hobbies" },
  { text: "Contact", href: "#contact" },
];

navLinks.forEach(({ text, href }) => {
  const link = document.createElement("a");

  link.textContent = text;
  link.href = href;
  link.classList.add("text-secondary");

  nav.append(link);
});

header.append(logo, nav);
document.body.prepend(header);

// Get In Touch message
const getInTouchBtn = document.getElementById("get-in-touch");
const messageBox = document.getElementById("message-box");

getInTouchBtn.addEventListener("click", () => {
  messageBox.textContent = "Feature in progress.";
});

// Form validation
const contactForm = document.querySelector(".contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const formFeedback = document.createElement("p");
formFeedback.setAttribute("role", "alert");

contactForm.querySelector("button").before(formFeedback);

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  const wordCount = message.split(/\s+/).filter(Boolean).length;

  if (name.length < 3) {
    formFeedback.textContent = "Name must be at least 3 characters.";
    nameInput.focus();
    return;
  }

  if (!emailInput.validity.valid) {
    formFeedback.textContent = "Enter a valid email address.";
    emailInput.focus();
    return;
  }

  if (wordCount < 3) {
    formFeedback.textContent = "Message must contain at least 3 words.";
    messageInput.focus();
    return;
  }

  formFeedback.textContent = "Message sent successfully!";
  contactForm.reset();
});