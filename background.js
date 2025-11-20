// Background service worker for Focus Guard extension

// Initialize default whitelist on extension installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(["whitelist"], (result) => {
    if (!result.whitelist) {
      // Set default whitelist with common productive sites
      const defaultWhitelist = [
        "google.com",
        "gmail.com",
        "docs.google.com",
        "drive.google.com",
      ];
      chrome.storage.local.set({ whitelist: defaultWhitelist });
    }
  });
});

// Extract domain from URL
function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    let hostname = urlObj.hostname;

    // Remove 'www.' prefix if present
    if (hostname.startsWith("www.")) {
      hostname = hostname.substring(4);
    }

    return hostname;
  } catch (e) {
    return null;
  }
}

// Check if domain is in whitelist
function isDomainWhitelisted(domain, whitelist) {
  if (!domain) return false;

  // Check exact match or subdomain match
  return whitelist.some((whitelistedDomain) => {
    // Exact match
    if (domain === whitelistedDomain) return true;

    // Subdomain match (e.g., mail.google.com matches google.com)
    if (domain.endsWith("." + whitelistedDomain)) return true;

    return false;
  });
}

// Check if URL should be allowed
function shouldAllowURL(url) {
  // Always allow extension pages and special Chrome URLs
  if (
    url.startsWith("chrome://") ||
    url.startsWith("chrome-extension://") ||
    url.startsWith("about:") ||
    url.startsWith("edge://") ||
    url === "about:blank" ||
    url === ""
  ) {
    return true;
  }

  return false;
}

// Handle navigation to check whitelist
chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  // Only check main frame navigations (not iframes)
  if (details.frameId !== 0) return;

  const url = details.url;

  // Skip special URLs
  if (shouldAllowURL(url)) return;

  const domain = extractDomain(url);

  // Check whitelist
  chrome.storage.local.get(["whitelist"], (result) => {
    const whitelist = result.whitelist || [];

    if (!isDomainWhitelisted(domain, whitelist)) {
      // Close the current tab and open a new tab
      chrome.tabs.remove(details.tabId, () => {
        chrome.tabs.create({ url: "chrome://newtab" });
      });
    }
  });
});

// Listen for messages from popup or blocked page
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getWhitelist") {
    chrome.storage.local.get(["whitelist"], (result) => {
      sendResponse({ whitelist: result.whitelist || [] });
    });
    return true; // Keep channel open for async response
  }

  if (request.action === "addDomain") {
    chrome.storage.local.get(["whitelist"], (result) => {
      const whitelist = result.whitelist || [];
      const domain = request.domain.toLowerCase().trim();

      // Remove www. prefix if present
      const cleanDomain = domain.startsWith("www.")
        ? domain.substring(4)
        : domain;

      if (!whitelist.includes(cleanDomain)) {
        whitelist.push(cleanDomain);
        chrome.storage.local.set({ whitelist: whitelist }, () => {
          sendResponse({ success: true, whitelist: whitelist });
        });
      } else {
        sendResponse({
          success: false,
          message: "Domain already in whitelist",
        });
      }
    });
    return true;
  }

  if (request.action === "removeDomain") {
    chrome.storage.local.get(["whitelist"], (result) => {
      let whitelist = result.whitelist || [];
      whitelist = whitelist.filter((d) => d !== request.domain);

      chrome.storage.local.set({ whitelist: whitelist }, () => {
        sendResponse({ success: true, whitelist: whitelist });
      });
    });
    return true;
  }
});
