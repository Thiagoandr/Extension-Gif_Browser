const url1 = document.getElementById('url1');
const url2 = document.getElementById('url2');
const preview1 = document.getElementById('preview1');
const preview2 = document.getElementById('preview2');
const intervalInput = document.getElementById('interval');
const saveBtn = document.getElementById('saveBtn');
const saved = document.getElementById('saved');

// Carrega config salva
chrome.storage.sync.get(['gif1', 'gif2', 'interval'], (data) => {
  if (data.gif1) { url1.value = data.gif1; preview1.src = data.gif1; }
  if (data.gif2) { url2.value = data.gif2; preview2.src = data.gif2; }
  if (data.interval) intervalInput.value = data.interval;
});

// Preview ao digitar
url1.addEventListener('input', () => { preview1.src = url1.value; });
url2.addEventListener('input', () => { preview2.src = url2.value; });

// Salva
saveBtn.addEventListener('click', () => {
  chrome.storage.sync.set({
    gif1: url1.value.trim(),
    gif2: url2.value.trim(),
    interval: parseInt(intervalInput.value) || 5
  }, () => {
    saved.style.display = 'block';
    setTimeout(() => saved.style.display = 'none', 2000);
  });
});
