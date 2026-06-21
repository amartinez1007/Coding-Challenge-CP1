const form = document.getElementById("feedback-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const commentsInput = document.getElementById("comments");

const charCount = document.getElementById("char-count");
const tooltip = document.getElementById("tooltip");
const validationMessage = document.getElementById("validation-message");
const feedbackDisplay = document.getElementById("feedback-display");

// Event delegation for input and textarea fields
form.addEventListener("input", function(event) {
  event.stopPropagation();

  if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") {
    const totalCharacters =
      nameInput.value.length +
      emailInput.value.length +
      commentsInput.value.length;

    charCount.textContent = `Characters: ${totalCharacters}`;
  }
});

// Event delegation for tooltip mouseover
form.addEventListener("mouseover", function(event) {
  event.stopPropagation();

  if (event.target.dataset.tooltip) {
    tooltip.textContent = event.target.dataset.tooltip;
  }
});

// Event delegation for tooltip mouseout
form.addEventListener("mouseout", function(event) {
  event.stopPropagation();

  if (event.target.dataset.tooltip) {
    tooltip.textContent = "";
  }
});

// Prevent empty form submission
form.addEventListener("submit", function(event) {
  event.preventDefault();
  event.stopPropagation();

  if (
    nameInput.value.trim() === "" ||
    emailInput.value.trim() === "" ||
    commentsInput.value.trim() === ""
  ) {
    validationMessage.textContent = "Please complete all fields before submitting.";
    return;
  }

  validationMessage.textContent = "";

  const feedbackEntry = document.createElement("div");
  feedbackEntry.classList.add("feedback-entry");

  feedbackEntry.innerHTML = `
    <h3>${nameInput.value}</h3>
    <p><strong>Email:</strong> ${emailInput.value}</p>
    <p><strong>Comments:</strong> ${commentsInput.value}</p>
  `;

  feedbackDisplay.appendChild(feedbackEntry);

  form.reset();
  charCount.textContent = "Characters: 0";
});

// Prevent background clicks from triggering form events
document.body.addEventListener("click", function(event) {
  if (!form.contains(event.target)) {
    event.stopPropagation();
  }
});