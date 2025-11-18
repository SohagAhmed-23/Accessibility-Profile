// Accessibility Widget v4.0 - Premium Design with Text Selection Toggle
// Only affects content area - does NOT modify other site buttons/styles
(function () {
  // ========== CONFIGURATION ==========
  const CONTENT_SELECTORS = 'main, #main-content, .main-content, .content, [role="main"]';
  let contentContainer = null;

  // ========== HELPER FUNCTIONS ==========
  const getContent = () => {
    if (!contentContainer) {
      contentContainer = document.querySelector(CONTENT_SELECTORS);
      if (!contentContainer) {
        contentContainer = document.body;
      }
    }
    return contentContainer;
  };

  const queryContent = (selector) => {
    const container = getContent();
    return container ? container.querySelectorAll(selector) : [];
  };

  const hasWidget = (el) => el.closest('#a11y-widget') !== null;

  // ========== STYLES ==========
  const style = document.createElement('style');
  style.textContent = `
    /* Accessibility Widget - Premium Design v4.0 */
    #a11y-toggle {
      position: fixed;
      bottom: 25px;
      right: 25px;
      z-index: 9999;
      width: 64px;
      height: 64px;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: linear-gradient(135deg, #2D318B 0%, #2D318B 100%);
      color: white;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(45, 49, 139, 0.5);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      font-size: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      animation: pulse 3s infinite;
    }

    @keyframes pulse {
      0%, 100% {
        box-shadow: 0 8px 24px rgba(45, 49, 139, 0.5), 0 0 0 0 rgba(45, 49, 139, 0.7);
      }
      50% {
        box-shadow: 0 8px 24px rgba(45, 49, 139, 0.5), 0 0 0 10px rgba(45, 49, 139, 0);
      }
    }

    #a11y-toggle:hover {
      transform: scale(1.12);
      box-shadow: 0 12px 32px rgba(45, 49, 139, 0.6);
    }

    #a11y-toggle:active {
      transform: scale(0.95);
    }

    #a11y-toggle:focus {
      outline: 3px solid #fbbf24;
      outline-offset: 3px;
    }

    /* Widget Container */
    #a11y-widget {
      display: none;
      position: fixed;
      bottom: 100px;
      right: 25px;
      z-index: 10000;
      width: 420px;
      max-height: 75vh;
      overflow-y: auto;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
      border-radius: 20px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25), 0 0 1px rgba(0, 0, 0, 0.1);
      padding: 28px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      border: 1px solid rgba(255, 255, 255, 0.8);
    }

    #a11y-widget.open {
      display: block;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    #a11y-widget h2 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 700;
      color: #1f2937;
      background: linear-gradient(135deg, #2D318B 0%, #2D318B 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.5px;
      text-align: center;
    }

    .a11y-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 24px;
      padding-bottom: 14px;
      border-bottom: 3px solid #e5e7eb;
    }

    .a11y-logo-img {
      width: 20vw;
      height: 6vh;
      object-fit: contain;
      object-position: center;
      flex-shrink: 0;
      border-radius: 8px;
    }

    .a11y-section {
      margin-bottom: 22px;
    }

    .a11y-section:last-child {
      margin-bottom: 0;
    }

    .a11y-title {
      font-size: 0.7rem;
      font-weight: 800;
      color: #2D318B;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .a11y-title::before {
      content: '';
      width: 3px;
      height: 12px;
      background: linear-gradient(135deg, #2D318B 0%, #2D318B 100%);
      border-radius: 2px;
    }

    .a11y-buttons {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .a11y-btn {
      padding: 12px 14px;
      border: 2px solid #e5e7eb;
      border-radius: 12px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      background: white;
      color: #374151;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      position: relative;
      overflow: hidden;
    }

    .a11y-btn::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #2D318B 0%, #2D318B 100%);
      z-index: -1;
      transition: left 0.3s ease;
    }

    .a11y-btn:hover {
      border-color: #2D318B;
      color: white;
      box-shadow: 0 6px 16px rgba(45, 49, 139, 0.25);
      transform: translateY(-2px);
    }

    .a11y-btn:hover::before {
      left: 0;
    }

    .a11y-btn:active {
      transform: translateY(0);
    }

    .a11y-btn-full {
      grid-column: 1 / -1;
      width: 100%;
    }

    #a11y-reset {
      width: 100% !important;
    }

    .a11y-btn.active {
      background: linear-gradient(135deg, #2D318B 0%, #2D318B 100%);
      color: white;
      border-color: #2D318B;
      box-shadow: 0 6px 16px rgba(45, 49, 139, 0.35);
    }

    .a11y-btn-danger {
      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
      color: white;
      border-color: #dc2626;
      margin-top: 16px;
      font-weight: 700;
    }

    .a11y-btn-danger::before {
      background: #991b1b;
    }

    .a11y-btn-danger:hover {
      color: white;
      border-color: #991b1b;
      box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
    }

    /* High Contrast Mode */
    main.a11y-high-contrast,
    #main-content.a11y-high-contrast,
    .main-content.a11y-high-contrast,
    .content.a11y-high-contrast,
    [role="main"].a11y-high-contrast {
      background-color: #000 !important;
      color: #ffff00 !important;
    }

    main.a11y-high-contrast *,
    #main-content.a11y-high-contrast *,
    .main-content.a11y-high-contrast *,
    .content.a11y-high-contrast *,
    [role="main"].a11y-high-contrast * {
      background-color: transparent !important;
      color: #ffff00 !important;
      border-color: #ffff00 !important;
    }

    body.a11y-high-contrast {
      background-color: #000 !important;
      color: #ffff00 !important;
    }

    body.a11y-high-contrast * {
      background-color: transparent !important;
      color: #ffff00 !important;
      border-color: #ffff00 !important;
    }

    body.a11y-high-contrast #a11y-widget {
      background: #000 !important;
      color: #ffff00 !important;
    }

    body.a11y-high-contrast #a11y-widget .a11y-btn {
      background: #ffff00 !important;
      color: #000 !important;
      border-color: #ffff00 !important;
    }

    body.a11y-high-contrast #a11y-widget .a11y-btn-danger {
      background: #ff0000 !important;
      border-color: #ffff00 !important;
    }
    main.a11y-invert-active,
    #main-content.a11y-invert-active,
    .main-content.a11y-invert-active,
    .content.a11y-invert-active,
    [role="main"].a11y-invert-active {
      filter: invert(1) !important;
    }

    body.a11y-invert-active {
      background-color: #fafafa;
    }

    /* If no container found, invert the body */
    body.a11y-invert-body {
      filter: invert(1) !important;
    }

    body.a11y-invert-body #a11y-widget {
      filter: invert(1) !important;
    }

    /* Text Selection Highlight */
    body.a11y-highlight-text ::selection {
      background: #fbbf24 !important;
      color: #000 !important;
    }

    body.a11y-highlight-text ::-moz-selection {
      background: #fbbf24 !important;
      color: #000 !important;
    }

    /* Link Highlighting */
    main .a11y-highlight-links a {
      background: #fef3c7 !important;
      border: 2px solid #f59e0b !important;
      border-radius: 4px !important;
      padding: 2px 4px !important;
      color: #000 !important;
      text-decoration: none !important;
    }

    #main-content .a11y-highlight-links a,
    .main-content .a11y-highlight-links a,
    .content .a11y-highlight-links a,
    [role="main"] .a11y-highlight-links a {
      background: #fef3c7 !important;
      border: 2px solid #f59e0b !important;
      border-radius: 4px !important;
      padding: 2px 4px !important;
      color: #000 !important;
      text-decoration: none !important;
    }

    body.a11y-highlight-links a {
      background: #fef3c7 !important;
      border: 2px solid #f59e0b !important;
      border-radius: 4px !important;
      padding: 2px 4px !important;
      color: #000 !important;
      text-decoration: none !important;
    }

    /* Hide Images */
    main .a11y-hide-images img,
    #main-content .a11y-hide-images img,
    .main-content .a11y-hide-images img,
    .content .a11y-hide-images img,
    [role="main"] .a11y-hide-images img {
      display: none !important;
    }

    body.a11y-hide-images img {
      display: none !important;
    }

    /* Dyslexic Font */
    @font-face {
      font-family: 'OpenDyslexic3';
      src: url('https://website-widgets.pages.dev/fonts/OpenDyslexic3-Regular.woff') format('woff');
    }

    .a11y-footer {
      margin-top: 18px;
      padding-top: 14px;
      border-top: 2px solid #e5e7eb;
      font-size: 0.75rem;
      color: #9ca3af;
      text-align: center;
      font-weight: 500;
    }

    .a11y-footer a {
      color: #2D318B;
      text-decoration: none;
      font-weight: 600;
      transition: color 0.2s;
    }

    .a11y-footer a:hover {
      color: #2D318B;
    }

    /* Scrollbar Styling */
    #a11y-widget::-webkit-scrollbar {
      width: 6px;
    }

    #a11y-widget::-webkit-scrollbar-track {
      background: #f1f5f9;
      border-radius: 10px;
    }

    #a11y-widget::-webkit-scrollbar-thumb {
      background: linear-gradient(135deg, #2D318B 0%, #2D318B 100%);
      border-radius: 10px;
    }

    #a11y-widget::-webkit-scrollbar-thumb:hover {
      background: linear-gradient(135deg, #22254a 0%, #22254a 100%);
    }
  `;
  document.head.appendChild(style);

  // ========== DOM CREATION ==========
  const toggle = document.createElement('button');
  toggle.id = 'a11y-toggle';
  toggle.innerHTML = '♿';
  toggle.setAttribute('aria-label', 'Toggle accessibility options');
  toggle.setAttribute('title', 'Accessibility');
  document.body.appendChild(toggle);

  const widget = document.createElement('div');
  widget.id = 'a11y-widget';
  widget.innerHTML = `
    <div class="a11y-header">
      <img src="https://www.shutterstock.com/image-vector/new-update-logo-template-illustration-260nw-1950163054.jpg" alt="" class="a11y-logo-img">
      <h2>Accessibility</h2>
    </div>
    
    <div class="a11y-section">
      <div class="a11y-title">Text</div>
      <div class="a11y-buttons">
        <button class="a11y-btn" id="a11y-text-plus">A+ Size</button>
        <button class="a11y-btn" id="a11y-text-minus">A- Size</button>
        <button class="a11y-btn" id="a11y-line-height">Line Height</button>
        <button class="a11y-btn" id="a11y-letter-space">Letter Space</button>
        <button class="a11y-btn" id="a11y-dyslexic">Dyslexic Font</button>
      </div>
    </div>

    <div class="a11y-section">
      <div class="a11y-title">Visual</div>
      <div class="a11y-buttons">
        <button class="a11y-btn" id="a11y-invert">Invert Colors</button>
        <button class="a11y-btn" id="a11y-contrast">High Contrast</button>
        <button class="a11y-btn" id="a11y-saturate-plus">Saturate+</button>
        <button class="a11y-btn" id="a11y-saturate-minus">Saturate-</button>
        <button class="a11y-btn" id="a11y-highlight-text">Highlight Text</button>
      </div>
    </div>

    <div class="a11y-section">
      <div class="a11y-title">Reading</div>
      <div class="a11y-buttons">
        <button class="a11y-btn a11y-btn-full" id="a11y-read">Read Screen</button>
      </div>
    </div>

    <div class="a11y-section">
      <div class="a11y-title">Navigation</div>
      <div class="a11y-buttons">
        <button class="a11y-btn" id="a11y-highlight">Highlight Links</button>
        <button class="a11y-btn" id="a11y-big-cursor">Big Cursor</button>
        <button class="a11y-btn" id="a11y-hide-images">Hide Images</button>
      </div>
    </div>

    <button class="a11y-btn a11y-btn-full a11y-btn-danger" id="a11y-reset">Reset All</button>

    <div class="a11y-footer">Powered by Brain Station 23</div>
  `;
  document.body.appendChild(widget);

  // ========== CORE FUNCTIONS ==========
  function adjustFontSize(step) {
    let current = parseFloat(localStorage.getItem('a11y_font_step') || 0);
    current += step;
    localStorage.setItem('a11y_font_step', current);

    queryContent('*').forEach(el => {
      if (!hasWidget(el)) {
        const computed = window.getComputedStyle(el);
        const size = parseFloat(computed.fontSize);
        if (!isNaN(size)) {
          el.style.fontSize = (size + step) + 'px';
        }
      }
    });
  }

  function restoreFontSize() {
    const step = parseFloat(localStorage.getItem('a11y_font_step') || 0);
    if (step !== 0) {
      queryContent('*').forEach(el => {
        if (!hasWidget(el)) {
          const computed = window.getComputedStyle(el);
          const size = parseFloat(computed.fontSize);
          if (!isNaN(size)) {
            el.style.fontSize = (size + step) + 'px';
          }
        }
      });
    }
  }

  function toggleDyslexic() {
    let enabled = localStorage.getItem('a11y_dyslexic') === '1';
    enabled = !enabled;
    localStorage.setItem('a11y_dyslexic', enabled ? '1' : '0');
    updateButtonState('a11y-dyslexic', enabled);

    queryContent('*').forEach(el => {
      if (!hasWidget(el) && !el.classList.contains('material-icons')) {
        if (enabled) {
          const orig = el.style.fontFamily;
          el.setAttribute('data-a11y-font', orig);
          el.style.fontFamily = 'OpenDyslexic3, sans-serif';
        } else {
          const orig = el.getAttribute('data-a11y-font');
          if (orig) {
            el.style.fontFamily = orig;
          } else {
            el.style.fontFamily = '';
          }
          el.removeAttribute('data-a11y-font');
        }
      }
    });
  }

  function toggleLineHeight() {
    let enabled = localStorage.getItem('a11y_line_height') === '1';
    enabled = !enabled;
    localStorage.setItem('a11y_line_height', enabled ? '1' : '0');
    updateButtonState('a11y-line-height', enabled);

    queryContent('*').forEach(el => {
      if (!hasWidget(el)) {
        if (enabled) {
          const orig = el.style.lineHeight;
          el.setAttribute('data-a11y-lh', orig);
          el.style.lineHeight = '1.8';
        } else {
          const orig = el.getAttribute('data-a11y-lh');
          if (orig) {
            el.style.lineHeight = orig;
          } else {
            el.style.lineHeight = '';
          }
          el.removeAttribute('data-a11y-lh');
        }
      }
    });
  }

  function toggleLetterSpacing() {
    let enabled = localStorage.getItem('a11y_letter_space') === '1';
    enabled = !enabled;
    localStorage.setItem('a11y_letter_space', enabled ? '1' : '0');
    updateButtonState('a11y-letter-space', enabled);

    queryContent('*').forEach(el => {
      if (!hasWidget(el)) {
        if (enabled) {
          const orig = el.style.letterSpacing;
          el.setAttribute('data-a11y-ls', orig);
          el.style.letterSpacing = '0.15em';
        } else {
          const orig = el.getAttribute('data-a11y-ls');
          if (orig) {
            el.style.letterSpacing = orig;
          } else {
            el.style.letterSpacing = '';
          }
          el.removeAttribute('data-a11y-ls');
        }
      }
    });
  }

  function toggleContrast() {
    let enabled = localStorage.getItem('a11y_contrast') === '1';
    enabled = !enabled;
    localStorage.setItem('a11y_contrast', enabled ? '1' : '0');
    updateButtonState('a11y-contrast', enabled);

    const container = getContent();
    
    if (enabled) {
      if (container && container !== document.body) {
        container.classList.add('a11y-high-contrast');
        document.body.classList.add('a11y-high-contrast');
      } else {
        document.body.classList.add('a11y-high-contrast');
      }
    } else {
      if (container && container !== document.body) {
        container.classList.remove('a11y-high-contrast');
        document.body.classList.remove('a11y-high-contrast');
      } else {
        document.body.classList.remove('a11y-high-contrast');
      }
    }
  }

  function toggleSaturation(direction) {
    let current = parseFloat(localStorage.getItem('a11y_saturate') || 1);
    if (direction === 'up') current += 0.5;
    else current = Math.max(0, current - 0.5);
    localStorage.setItem('a11y_saturate', current);

    queryContent('*').forEach(el => {
      if (!hasWidget(el)) {
        el.style.filter = `saturate(${current})`;
      }
    });
  }

  function toggleInvert() {
    let enabled = localStorage.getItem('a11y_invert') === '1';
    enabled = !enabled;
    localStorage.setItem('a11y_invert', enabled ? '1' : '0');
    updateButtonState('a11y-invert', enabled);

    const container = getContent();
    
    if (enabled) {
      if (container && container !== document.body) {
        container.classList.add('a11y-invert-active');
        document.body.classList.add('a11y-invert-active');
      } else {
        // Fallback: invert entire body
        document.body.classList.add('a11y-invert-body');
      }
    } else {
      if (container && container !== document.body) {
        container.classList.remove('a11y-invert-active');
        document.body.classList.remove('a11y-invert-active');
      } else {
        document.body.classList.remove('a11y-invert-body');
      }
    }
  }

  function toggleHighlightText() {
    let enabled = localStorage.getItem('a11y_highlight_text') === '1';
    enabled = !enabled;
    localStorage.setItem('a11y_highlight_text', enabled ? '1' : '0');
    updateButtonState('a11y-highlight-text', enabled);

    if (enabled) {
      document.body.classList.add('a11y-highlight-text');
    } else {
      document.body.classList.remove('a11y-highlight-text');
    }
  }

  function toggleHighlightLinks() {
    let enabled = localStorage.getItem('a11y_highlight') === '1';
    enabled = !enabled;
    localStorage.setItem('a11y_highlight', enabled ? '1' : '0');
    updateButtonState('a11y-highlight', enabled);

    const container = getContent();
    if (enabled) {
      if (container && container !== document.body) {
        container.classList.add('a11y-highlight-links');
      }
      // Also apply to body as fallback
      document.body.classList.add('a11y-highlight-links');
    } else {
      if (container && container !== document.body) {
        container.classList.remove('a11y-highlight-links');
      }
      document.body.classList.remove('a11y-highlight-links');
    }
  }

  function toggleBigCursor() {
    let enabled = localStorage.getItem('a11y_big_cursor') === '1';
    enabled = !enabled;
    localStorage.setItem('a11y_big_cursor', enabled ? '1' : '0');
    updateButtonState('a11y-big-cursor', enabled);

    if (enabled) {
      document.body.style.cursor = 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxOCIgZmlsbD0iIzJEMzE4QiIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiLz48L3N2Zz4=") 20 20, auto';
    } else {
      document.body.style.cursor = 'auto';
    }
  }

  function toggleHideImages() {
    let enabled = localStorage.getItem('a11y_hide_images') === '1';
    enabled = !enabled;
    localStorage.setItem('a11y_hide_images', enabled ? '1' : '0');
    updateButtonState('a11y-hide-images', enabled);

    if (enabled) {
      document.body.classList.add('a11y-hide-images');
    } else {
      document.body.classList.remove('a11y-hide-images');
    }
  }

  function updateButtonState(buttonId, isActive) {
    const btn = document.getElementById(buttonId);
    if (btn) {
      if (isActive) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    }
  }

  function readScreen() {
    const btn = document.getElementById('a11y-read');
    
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      btn.textContent = 'Read Screen';
      return;
    }

    const container = getContent() || document.body;
    let text = '';
    
    if (container && container !== document.body) {
      text = container.innerText || container.textContent || '';
    } else {
      const elements = Array.from(document.querySelectorAll('body *'))
        .filter(el => !el.closest('#a11y-widget') && el.offsetHeight > 0);
      text = elements.map(el => el.innerText || el.textContent).join(' ');
    }

    text = text.replace(/\s+/g, ' ').trim();
    
    if (!text || text.length < 10) {
      alert('No readable content found on this page.');
      return;
    }

    const sentences = text.match(/[^\.!\?]+[\.!\?]+/g) || [text];
    let currentSentence = 0;

    function speakNext() {
      if (currentSentence >= sentences.length) {
        btn.textContent = 'Read Screen';
        return;
      }

      const sentence = sentences[currentSentence++].trim();
      if (!sentence) {
        speakNext();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.onend = speakNext;
      utterance.onerror = () => {
        console.error('Speech error');
        btn.textContent = 'Read Screen';
      };

      window.speechSynthesis.speak(utterance);
    }

    btn.textContent = 'Stop Reading';
    speakNext();
  }

  function resetAll() {
    if (!confirm('Reset all accessibility settings?')) return;

    Object.keys(localStorage)
      .filter(key => key.startsWith('a11y_'))
      .forEach(key => localStorage.removeItem(key));

    location.reload();
  }

  // ========== RESTORE ON LOAD ==========
  restoreFontSize();
  
  if (localStorage.getItem('a11y_dyslexic') === '1') {
    toggleDyslexic();
    updateButtonState('a11y-dyslexic', true);
  }
  if (localStorage.getItem('a11y_line_height') === '1') {
    toggleLineHeight();
    updateButtonState('a11y-line-height', true);
  }
  if (localStorage.getItem('a11y_letter_space') === '1') {
    toggleLetterSpacing();
    updateButtonState('a11y-letter-space', true);
  }
  if (localStorage.getItem('a11y_contrast') === '1') {
    const container = getContent();
    if (container && container !== document.body) {
      container.classList.add('a11y-high-contrast');
    }
    document.body.classList.add('a11y-high-contrast');
    updateButtonState('a11y-contrast', true);
  }
  
  const sat = localStorage.getItem('a11y_saturate');
  if (sat && sat !== '1') {
    queryContent('*').forEach(el => {
      if (!hasWidget(el)) el.style.filter = `saturate(${sat})`;
    });
  }
  
  if (localStorage.getItem('a11y_invert') === '1') {
    const container = getContent();
    if (container && container !== document.body) {
      container.classList.add('a11y-invert-active');
      document.body.classList.add('a11y-invert-active');
    } else {
      document.body.classList.add('a11y-invert-body');
    }
    updateButtonState('a11y-invert', true);
  }
  
  if (localStorage.getItem('a11y_highlight_text') === '1') {
    document.body.classList.add('a11y-highlight-text');
    updateButtonState('a11y-highlight-text', true);
  }
  
  if (localStorage.getItem('a11y_highlight') === '1') {
    const container = getContent();
    if (container && container !== document.body) {
      container.classList.add('a11y-highlight-links');
    }
    document.body.classList.add('a11y-highlight-links');
    updateButtonState('a11y-highlight', true);
  }
  
  if (localStorage.getItem('a11y_big_cursor') === '1') {
    document.body.style.cursor = 'url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxOCIgZmlsbD0iIzQzNDc5NyIgc3Ryb2tlPSIjZmZmZmZmIiBzdHJva2Utd2lkdGg9IjIiLz48L3N2Zz4=\") 20 20, auto';
    updateButtonState('a11y-big-cursor', true);
  }
  
  if (localStorage.getItem('a11y_hide_images') === '1') {
    document.body.classList.add('a11y-hide-images');
    updateButtonState('a11y-hide-images', true);
  }

  // ========== EVENT LISTENERS ==========
  toggle.addEventListener('click', () => {
    widget.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!widget.contains(e.target) && e.target !== toggle) {
      widget.classList.remove('open');
    }
  });

  document.getElementById('a11y-text-plus').addEventListener('click', () => adjustFontSize(2));
  document.getElementById('a11y-text-minus').addEventListener('click', () => adjustFontSize(-2));
  document.getElementById('a11y-line-height').addEventListener('click', toggleLineHeight);
  document.getElementById('a11y-letter-space').addEventListener('click', toggleLetterSpacing);
  document.getElementById('a11y-dyslexic').addEventListener('click', toggleDyslexic);
  document.getElementById('a11y-invert').addEventListener('click', toggleInvert);
  document.getElementById('a11y-contrast').addEventListener('click', toggleContrast);
  document.getElementById('a11y-saturate-plus').addEventListener('click', () => toggleSaturation('up'));
  document.getElementById('a11y-saturate-minus').addEventListener('click', () => toggleSaturation('down'));
  document.getElementById('a11y-highlight-text').addEventListener('click', toggleHighlightText);
  document.getElementById('a11y-highlight').addEventListener('click', toggleHighlightLinks);
  document.getElementById('a11y-big-cursor').addEventListener('click', toggleBigCursor);
  document.getElementById('a11y-hide-images').addEventListener('click', toggleHideImages);
  document.getElementById('a11y-read').addEventListener('click', readScreen);
  document.getElementById('a11y-reset').addEventListener('click', resetAll);

  // Global exposure
  window.a11yWidget = {
    reset: resetAll,
    toggle: () => widget.classList.toggle('open')
  };
})();

