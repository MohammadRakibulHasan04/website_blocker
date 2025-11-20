// Blocked page script

// Get URL parameters
const urlParams = new URLSearchParams(window.location.search);
const blockedDomain = urlParams.get("domain");

// Display blocked domain
document.getElementById("blockedDomain").textContent =
  blockedDomain || "Unknown Domain";

// Rotating productivity quotes
const quotes = [
  "Focus is the key to productivity.",
  "Your attention is your most valuable asset.",
  "Discipline equals freedom.",
  "What you do today can improve all your tomorrows.",
  "The secret of getting ahead is getting started.",
  "Focus on being productive instead of busy.",
  "Success is the sum of small efforts repeated day in and day out.",
  "You don't have to be great to start, but you have to start to be great.",
  "The way to get started is to quit talking and begin doing.",
  "Don't watch the clock; do what it does. Keep going.",
];

// Randomly select and display a quote
const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
document.querySelector(".quote").textContent = `"${randomQuote}"`;

// Rotating motivational messages
const motivationalMessages = [
  "Focus on what truly matters",
  "Browse safe sites only",
  "Stay distraction-free",
  "Your productivity matters",
  "Stay focused, stay productive",
  "Build better habits",
  "Time is your most valuable asset",
];

// Change motivational message every 4 seconds
let messageIndex = 0;
const messageElement = document.querySelector(".motivational-message");

setInterval(() => {
  messageIndex = (messageIndex + 1) % motivationalMessages.length;
  messageElement.style.animation = "none";
  setTimeout(() => {
    messageElement.textContent = motivationalMessages[messageIndex];
    messageElement.style.animation = "fadeInOut 4s ease-in-out infinite";
  }, 50);
}, 4000);
