// Price values for hire duration
const prices = {
  fullday: 350,
  halfday: 200,
};

// Get elements
const durationSelect = document.getElementById("duration");
const quotePriceElement = document.getElementById("quoteprice");
const locationSelect = document.getElementById("location");
const quoteStatementElement = document.getElementById("quotestatement");
const quoteTitleElement = document.getElementById("quote-title");

// Function to update the quote price
function updateQuotePrice() {
  const selectedLocation = locationSelect.value;

  // Only update price if location is not "other"
  if (selectedLocation !== "other") {
    const quotePriceElement = document.getElementById("quoteprice");
    const selectedDuration = durationSelect.value;
    const price = prices[selectedDuration];
    quotePriceElement.textContent = price;
  }
}

// Function to handle location changes
function handleLocationChange() {
  const selectedLocation = locationSelect.value;

  if (selectedLocation === "other") {
    quoteStatementElement.innerHTML =
      "For areas outside the West Midlands, please call us to discuss pricing.";
    quoteStatementElement.style.color = "red";
    quoteTitleElement.style.display = "none";
  } else {
    quoteStatementElement.innerHTML =
      'Your estimated quote is: £<span id="quoteprice">0</span>';
    quoteStatementElement.style.color = "";
    quoteTitleElement.style.display = "";
    // Re-get the quotePriceElement after innerHTML change
    const newQuotePriceElement = document.getElementById("quoteprice");
    const selectedDuration = durationSelect.value;
    const price = prices[selectedDuration];
    newQuotePriceElement.textContent = price;
  }
}

// Add event listener for duration changes
durationSelect.addEventListener("change", updateQuotePrice);

// Add event listener for location changes
locationSelect.addEventListener("change", handleLocationChange);

// Set initial price when page loads
document.addEventListener("DOMContentLoaded", () => {
  updateQuotePrice();

  // Hamburger Menu Toggle
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });

    // Close menu when clicking on a nav link
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
      });
    });
  }
});
