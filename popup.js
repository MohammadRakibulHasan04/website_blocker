// Popup script for whitelist management

const domainInput = document.getElementById("domainInput");
const addButton = document.getElementById("addButton");
const whitelistContainer = document.getElementById("whitelistContainer");
const messageDiv = document.getElementById("message");

// Load and display whitelist
function loadWhitelist() {
  chrome.runtime.sendMessage({ action: "getWhitelist" }, (response) => {
    displayWhitelist(response.whitelist);
  });
}

// Display whitelist in UI
function displayWhitelist(whitelist) {
  whitelistContainer.innerHTML = "";

  if (!whitelist || whitelist.length === 0) {
    whitelistContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">📝</div>
        <div class="empty-state-text">No domains in whitelist.<br>Add your first domain to get started!</div>
      </div>
    `;
    return;
  }

  // Sort alphabetically
  whitelist.sort().forEach((domain) => {
    const domainItem = document.createElement("div");
    domainItem.className = "domain-item";

    const domainName = document.createElement("span");
    domainName.className = "domain-name";
    domainName.textContent = domain;

    const removeButton = document.createElement("button");
    removeButton.className = "remove-button";
    removeButton.textContent = "Remove";
    removeButton.onclick = () => removeDomain(domain);

    domainItem.appendChild(domainName);
    domainItem.appendChild(removeButton);
    whitelistContainer.appendChild(domainItem);
  });
}

// Show message to user
function showMessage(text, type) {
  messageDiv.textContent = text;
  messageDiv.className = `message ${type}`;

  setTimeout(() => {
    messageDiv.className = "message hidden";
  }, 3000);
}

// Validate domain format
function isValidDomain(domain) {
  const domainRegex =
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/i;
  return domainRegex.test(domain);
}

// Add domain to whitelist
function addDomain() {
  let domain = domainInput.value.trim().toLowerCase();

  if (!domain) {
    showMessage("Please enter a domain", "error");
    return;
  }

  // Remove protocol if present
  domain = domain.replace(/^https?:\/\//, "");

  // Remove www. prefix
  if (domain.startsWith("www.")) {
    domain = domain.substring(4);
  }

  // Remove trailing slash and path
  domain = domain.split("/")[0];

  // Validate domain
  if (!isValidDomain(domain)) {
    showMessage("Invalid domain format", "error");
    return;
  }

  chrome.runtime.sendMessage(
    { action: "addDomain", domain: domain },
    (response) => {
      if (response.success) {
        showMessage(`✓ ${domain} added to whitelist`, "success");
        domainInput.value = "";
        displayWhitelist(response.whitelist);
      } else {
        showMessage(response.message || "Failed to add domain", "error");
      }
    }
  );
}

// Remove domain from whitelist
function removeDomain(domain) {
  if (confirm(`Remove "${domain}" from whitelist?`)) {
    chrome.runtime.sendMessage(
      { action: "removeDomain", domain: domain },
      (response) => {
        if (response.success) {
          showMessage(`✓ ${domain} removed from whitelist`, "success");
          displayWhitelist(response.whitelist);
        } else {
          showMessage("Failed to remove domain", "error");
        }
      }
    );
  }
}

// Event listeners
addButton.addEventListener("click", addDomain);

domainInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addDomain();
  }
});

// Load whitelist on popup open
document.addEventListener("DOMContentLoaded", loadWhitelist);
