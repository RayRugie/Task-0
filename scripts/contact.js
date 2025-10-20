document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const success = document.getElementById("success");
  const submitBtn = e.target.querySelector('button[type="submit"]');

  let isValid = true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Clear old messages
  document.querySelectorAll(".error").forEach(err => err.textContent = "");
  success.textContent = "";

  // Trim and validate
  const nameValue = name.value.trim();
  const emailValue = email.value.trim();
  const subjectValue = subject.value.trim();
  const messageValue = message.value.trim();

  if (!nameValue) {
    document.getElementById("error-name").textContent = "Full name is required.";
    isValid = false;
  }

  if (!emailRegex.test(emailValue)) {
    document.getElementById("error-email").textContent = "Please enter a valid email.";
    isValid = false;
  }

  if (!subjectValue) {
    document.getElementById("error-subject").textContent = "Subject is required.";
    isValid = false;
  }

  if (messageValue.length < 10) {
    document.getElementById("error-message").textContent = "Message must be at least 10 characters.";
    isValid = false;
  }

  if (isValid) {
    try {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      success.textContent = "Sending...";

      // Create FormData with validated values only
      const formData = new FormData();
      formData.append("name", nameValue);
      formData.append("email", emailValue);
      formData.append("subject", subjectValue);
      formData.append("message", messageValue);
      formData.append("access_key", "64dc58cc-7a73-4d32-aa5f-e534b431a3bc");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        success.textContent = "Thank you! Your message has been submitted successfully.";
        success.style.color = "#4caf50";
        e.target.reset();
        submitBtn.textContent = "Submit";
      } else {
        success.textContent = "Error: " + (data.message || "Unknown error occurred");
        success.style.color = "#ff6b6b";
        submitBtn.textContent = "Submit";
      }
    } catch (error) {
      success.textContent = "Error submitting form. Please try again.";
      success.style.color = "#ff6b6b";
      submitBtn.textContent = "Submit";
      console.error("Form submission error:", error);
    } finally {
      submitBtn.disabled = false;
    }
  }
});