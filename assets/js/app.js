document.addEventListener("DOMContentLoaded", () => {
  const paymentForm = document.getElementById("paymentForm");
  const paymentCardWrapper = document.getElementById("paymentCardWrapper");

  const cardNumberInput = document.getElementById("cardNumber");
  const cardHolderInput = document.getElementById("cardHolder");
  const expiryMonthInput = document.getElementById("expiryMonth");
  const expiryYearInput = document.getElementById("expiryYear");
  const cardCvvInput = document.getElementById("cardCvv");
  const toggleCvvButton = document.getElementById("toggleCvv");

  const cardNumberDisplay = document.getElementById("cardNumberDisplay");
  const cardHolderDisplay = document.getElementById("cardHolderDisplay");
  const cardHolderBackDisplay = document.getElementById("cardHolderBackDisplay");
  const cardMonthDisplay = document.getElementById("cardMonthDisplay");
  const cardYearDisplay = document.getElementById("cardYearDisplay");
  const cardCvvDisplay = document.getElementById("cardCvvDisplay");

  const defaults = {
    number: "4284 1297 5612 9084",
    holder: "Marco Lara",
    month: "08",
    year: "29",
    cvv: "314"
  };

  let isCvvVisible = false;

  function sanitizeCardNumber(value) {
    return value.replace(/\D/g, "").slice(0, 16);
  }

  function formatCardNumber(value) {
    return sanitizeCardNumber(value).replace(/(.{4})/g, "$1 ").trim();
  }

  function sanitizeHolder(value) {
    return value
      .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "")
      .replace(/\s{2,}/g, " ")
      .trimStart()
      .slice(0, 26);
  }

  function sanitizeCvv(value) {
    return value.replace(/\D/g, "").slice(0, 3);
  }

  function updateCardNumber() {
    const formatted = formatCardNumber(cardNumberInput.value);
    cardNumberInput.value = formatted;
    cardNumberDisplay.textContent = formatted || defaults.number;
  }

  function updateCardHolder() {
    const cleanValue = sanitizeHolder(cardHolderInput.value);
    cardHolderInput.value = cleanValue;

    const finalValue = cleanValue || defaults.holder;

    cardHolderDisplay.textContent = finalValue;
    cardHolderBackDisplay.textContent = finalValue;
  }

  function updateExpiry() {
    cardMonthDisplay.textContent = expiryMonthInput.value || defaults.month;
    cardYearDisplay.textContent = expiryYearInput.value || defaults.year;
  }

  function updateCvv() {
    const cleanValue = sanitizeCvv(cardCvvInput.value);
    cardCvvInput.value = cleanValue;

    cardCvvDisplay.textContent = cleanValue || defaults.cvv;
  }

  function flipCardToBack() {
    paymentCardWrapper.classList.add("is-flipped");
  }

  function flipCardToFront() {
    paymentCardWrapper.classList.remove("is-flipped");
  }

  function toggleCvvVisibility() {
    isCvvVisible = !isCvvVisible;

    if (isCvvVisible) {
      cardCvvInput.type = "text";
      toggleCvvButton.innerHTML = '<i class="bi bi-eye-slash"></i>';
    } else {
      cardCvvInput.type = "password";
      toggleCvvButton.innerHTML = '<i class="bi bi-eye"></i>';
    }
  }

  function initializeDisplays() {
    cardNumberDisplay.textContent = defaults.number;
    cardHolderDisplay.textContent = defaults.holder;
    cardHolderBackDisplay.textContent = defaults.holder;
    cardMonthDisplay.textContent = defaults.month;
    cardYearDisplay.textContent = defaults.year;
    cardCvvDisplay.textContent = defaults.cvv;

    expiryMonthInput.value = defaults.month;
    expiryYearInput.value = defaults.year;
    cardCvvInput.type = "password";
    toggleCvvButton.innerHTML = '<i class="bi bi-eye"></i>';
    isCvvVisible = false;

    flipCardToFront();
  }

  cardNumberInput.addEventListener("input", updateCardNumber);
  cardHolderInput.addEventListener("input", updateCardHolder);
  expiryMonthInput.addEventListener("change", updateExpiry);
  expiryYearInput.addEventListener("change", updateExpiry);

  cardCvvInput.addEventListener("input", updateCvv);

  cardCvvInput.addEventListener("focus", () => {
    flipCardToBack();
  });

  cardCvvInput.addEventListener("blur", () => {
    setTimeout(() => {
      flipCardToFront();
    }, 120);
  });

  toggleCvvButton.addEventListener("click", () => {
    toggleCvvVisibility();
    cardCvvInput.focus();
  });

  paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Pago procesado correctamente.");
  });

  initializeDisplays();
});