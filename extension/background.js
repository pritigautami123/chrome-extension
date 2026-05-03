let activeTabId = null;
let startTime = null;

chrome.tabs.onActivated.addListener(activeInfo => {
    handleTabChange(activeInfo.tabId);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (activeTabId === tabId && changeInfo.status === 'complete') {
        handleTabChange(tabId);
    }
});

chrome.windows.onFocusChanged.addListener(windowId => {
    if (windowId === chrome.windows.WINDOW_ID_NONE) {
        // Browser lost focus
        handleTabChange(null);
    } else {
        chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
            if (tabs[0]) handleTabChange(tabs[0].id);
        });
    }
});

async function handleTabChange(newTabId) {
    if (activeTabId && startTime) {
        // Calculate time spent on previous tab
        const timeSpent = (Date.now() - startTime) / 1000;
        
        try {
            const tab = await chrome.tabs.get(activeTabId);
            if (tab.url && !tab.url.startsWith('chrome://')) {
                const url = new URL(tab.url);
                sendAnalyticsData(url.hostname, timeSpent);
            }
        } catch (e) {
            console.log('Error getting tab info', e);
        }
    }

    activeTabId = newTabId;
    startTime = newTabId ? Date.now() : null;
}

function sendAnalyticsData(domain, timeSpentSeconds) {
    fetch('http://localhost:3004/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain, timeSpentSeconds })
    }).catch(err => console.log('Error sending analytics:', err));
}
