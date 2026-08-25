const form = document.getElementById("contactForm");

form.addEventListener("submit", function (submit) {
  submit.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (name.length < 3) {
    alert("Name must be at least 3 characters.");
    return;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  const wordCount = message.split(/\s+/).filter(word => word !== "").length;

  if (wordCount < 3) {
    alert("Message must contain at least 3 words.");
    return;
  }

  alert("Form submitted successfully!");
});