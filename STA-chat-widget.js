(function() {
  // --- Create chat container ---
  const widgetHTML = `
    <div id="customChatContainer">
      <!-- Paste your entire widget HTML here (excluding <!DOCTYPE> etc.) -->
      <button id="chatButton">
        <img id="chatIcon" src="https://storage.googleapis.com/msgsndr/QtVTuV3n8FWzuEoGRGJZ/media/6904ba8a6bade6bd7436be15.png" alt="Chat Icon">
      </button>
      <div id="chatWindow">
        <div class="chatTitleBar">
          <span>AI Chat Assistant</span>
          <span class="chatClose" id="closeChat">&times;</span>
        </div>
        <div class="chatIntroText">
          <p><b>Welcome!</b><br>Choose how you’d like to connect with us.<br>Our <b>AI-Powered Voice and Chat assistants</b> are here to assist you instantly.</p>
        </div>
        <div class="chatOptionsContainer">
          <div class="chatOption">
            <button class="aiButton" id="voiceAIButton">
              <img src="https://storage.googleapis.com/msgsndr/QtVTuV3n8FWzuEoGRGJZ/media/6904ba8a1e8e88bf843af03f.png" alt="Voice AI">
              <span>Voice AI</span>
            </button>
            <p>Talk to us - get instant answers from our AI Voice Assistant.</p>
          </div>
          <div class="chatOption">
            <button class="aiButton" id="conversationAIButton">
              <img src="https://storage.googleapis.com/msgsndr/QtVTuV3n8FWzuEoGRGJZ/media/6904ba8aa689fa07f713edf5.png" alt="Conversation AI">
              <span>Conversation AI</span>
            </button>
            <p>Chat with us - our AI Chat Assistant replies instantly.</p>
          </div>
        </div>
        <div id="chatContent"></div>
      </div>
    </div>
  `;

  // Inject into page
  const container = document.createElement('div');
  container.innerHTML = widgetHTML;
  document.body.appendChild(container);

  // --- Inject CSS ---
  const style = document.createElement('style');
  style.textContent = `
    /* Paste your CSS here exactly as in your HTML */
    #chatButton { position: fixed; bottom: 20px; right: 20px; background-color: #E23F2AFF; border: none; border-radius: 50%; width: 60px; height: 60px; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 6px rgba(0,0,0,0.2); padding: 0; z-index: 9999; }
    #chatWindow { position: fixed; bottom: 90px; right: 20px; width: 300px; background-color: #fff; border: 2px solid #E23F2AFF; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.3); display: none; flex-direction: column; overflow: hidden; box-sizing: border-box; z-index: 9998; }
    /* ... (rest of CSS) ... */
  `;
  document.head.appendChild(style);

  // --- Add Script Logic ---
  const chatButton = container.querySelector('#chatButton');
  const chatWindow = container.querySelector('#chatWindow');
  const chatContent = container.querySelector('#chatContent');
  const chatIcon = container.querySelector('#chatIcon');
  const closeChat = container.querySelector('#closeChat');

  chatButton.addEventListener('click', () => {
    chatWindow.style.display = (chatWindow.style.display === 'flex') ? 'none' : 'flex';
  });

  closeChat.addEventListener('click', () => {
    chatWindow.style.display = 'none';
  });

  function loadWidget(widgetScriptSrc, widgetDataResources, widgetId) {
    chatContent.innerHTML = '';
    const script = document.createElement('script');
    script.src = widgetScriptSrc;
    script.setAttribute('data-resources-url', widgetDataResources);
    script.setAttribute('data-widget-id', widgetId);
    chatContent.appendChild(script);
  }

  function showLoadingThenHide(widgetScriptSrc, widgetDataResources, widgetId) {
    chatWindow.style.display = 'none';
    chatIcon.style.display = 'none';
    const spinner = document.createElement('div');
    spinner.classList.add('spinner');
    chatButton.appendChild(spinner);
    setTimeout(() => {
      chatButton.style.display = 'none';
      loadWidget(widgetScriptSrc, widgetDataResources, widgetId);
    }, 2000);
  }

  container.querySelector('#voiceAIButton').addEventListener('click', () => {
    showLoadingThenHide(
      'https://widgets.leadconnectorhq.com/loader.js',
      'https://widgets.leadconnectorhq.com/chat-widget/loader.js',
      '68f779ef3693842c8f4ca4a3'
    );
  });

  container.querySelector('#conversationAIButton').addEventListener('click', () => {
    showLoadingThenHide(
      'https://beta.leadconnectorhq.com/loader.js',
      'https://beta.leadconnectorhq.com/chat-widget/loader.js',
      '68d58bfc2b08b98b746c6dd5'
    );
  });
})();
