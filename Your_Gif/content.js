const DEFAULTS = {
  gif1: 'https://media2.giphy.com/media/u0aW9QM5WRvaebIK9v/giphy.gif',
  gif2: 'https://media3.giphy.com/media/5AJqQUb71cukAewkuu/giphy.gif',
  interval: 5
};

function makeImg(src) {
  const el = document.createElement('img');
  el.src = src;
  el.style.cssText = `
    position: fixed;
    bottom: 16px;
    right: 16px;
    width: 110px;
    height: 110px;
    image-rendering: pixelated;
    z-index: 999999;
    cursor: pointer;
    filter: drop-shadow(0 4px 8px rgba(0,0,0,0.4));
  `;
  el.onclick = () => {
    el.style.transform = el.style.transform === 'scaleX(-1)' ? '' : 'scaleX(-1)';
  };
  return el;
}

chrome.storage.sync.get(['gif1', 'gif2', 'interval'], (data) => {
  const src1 = data.gif1 || DEFAULTS.gif1;
  const src2 = data.gif2 || DEFAULTS.gif2;
  const seconds = (data.interval || DEFAULTS.interval) * 1000;

  const img1 = makeImg(src1);
  const img2 = makeImg(src2);

  document.body.appendChild(img1);

  setInterval(() => {
    if (document.body.contains(img1)) {
      img1.remove();
      document.body.appendChild(img2);
    } else {
      img2.remove();
      document.body.appendChild(img1);
    }
  }, seconds);
});
