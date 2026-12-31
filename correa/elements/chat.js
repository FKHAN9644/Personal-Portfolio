// Messages are untrusted (from the visitor and from the model), so they only
// ever go in as text. Never use innerHTML here.
function addMessage(role, text) {
  const el = document.createElement('div');
  el.className = `message ${role}`;
  el.textContent = text;
  document.getElementById('messages').appendChild(el);
  return el;
}

function applyUserPreferences(responseText) {
  // Font change
  const fontMatch = responseText.match(/(?:font|text) to ['"]?([\w\s]+)['"]?/i);
  if (fontMatch) {
    const quirky = fontMatch[1].trim();
    document.body.style.transition = 'font-family 1s ease';
    document.body.style.fontFamily = `"${quirky}", sans-serif`;
    document.body.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(2deg)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(0deg)' }], {
      duration: 300,
      iterations: 1
    });
  }
}

function setBackgroundColorFromUser(inputText) {
  const colorRegex = /(set|change)\s+(the\s+)?background\s+(color\s+)?to\s+([\w\s#()%,.-]+)/i;
  const match = inputText.match(colorRegex);

  if (match) {
const color = match[4].trim().toLowerCase();
const testEl = document.createElement('div');
document.body.appendChild(testEl);
testEl.style.backgroundColor = color;
const isValid = !!testEl.style.backgroundColor;
testEl.remove();

if (isValid) {
  const isDark = document.body.classList.contains('dark');
  const targetVar = isDark ? '--user-background-dark' : '--user-background-light';
  document.documentElement.style.setProperty(targetVar, color);

  // force update to --user-background
  document.documentElement.style.setProperty('--user-background',
    getComputedStyle(document.documentElement).getPropertyValue(targetVar).trim()
  );

  console.log(`✅ ${targetVar} updated to: ${color}`);
} else {
  console.warn(`❌ "${color}" is not a valid CSS color.`);
}
  }
}

document.getElementById('send-btn').addEventListener('click', async () => {
  const promptInput = document.getElementById('prompt');
  const message = promptInput.value.trim();
  if (!message) return;

  const messagesDiv = document.getElementById('messages');
  addMessage('user', message);
  promptInput.value = '';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: message })
    });
    if (!res.ok) throw new Error(`Backend returned ${res.status}`);
    const data = await res.json();
    if (typeof data.reply !== 'string') throw new Error('Backend sent no reply');
    typeResponse(addMessage('assistant', ''), data.reply);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  } catch (err) {
    addMessage('assistant', 'Error reaching backend.');
  }
});

function typeResponse(container, text, delay = 30) {
  let i = 0;
  const interval = setInterval(() => {
    if (i < text.length) {
      container.textContent += text.charAt(i);
      i++;
      const messagesDiv = document.getElementById('messages');
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    } else {
      clearInterval(interval);
      applyUserPreferences(text);
      setBackgroundColorFromUser(text);
    }
  }, delay);
}

document.getElementById('prompt').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    document.getElementById('send-btn').click();
  }
});

const toggle = document.getElementById('switch');
const prefersDark = localStorage.getItem('theme') === 'dark';

if (prefersDark) {
  document.body.classList.add('dark');
  toggle.checked = true;
}

toggle.addEventListener('change', () => {
  if (toggle.checked) {
    document.body.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.body.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
});
