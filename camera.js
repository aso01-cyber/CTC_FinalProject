// --- Constants ---
const WIDTH = 1176;
const HEIGHT = 1470;
const HALF = HEIGHT / 2;


// --- DOM Elements ---
const elements = {
  video: document.getElementById('liveVideo'),
  canvas: document.getElementById('finalCanvas'),
  ctx: document.getElementById('finalCanvas').getContext('2d'),
  takePhotoBtn: document.getElementById('takePhoto'),
  downloadBtn: document.getElementById('downloadBtn'),
  countdownEl: document.querySelector('.countdown-timer')
};

let photoStage = 0; // 0 = top, 1 = bottom, 2 = done

// --- Utility Functions ---
function moveVideoToHalf(index) {
  const { video } = elements;
  video.style.display = 'block';
  video.style.top = index === 0 ? '0' : '50%';
  video.style.left = '0';
  video.style.width = '100%';
  video.style.height = '50%';
}

function startCountdown(callback) {
  let count = 3;
  const { countdownEl } = elements;

  countdownEl.textContent = count;
  countdownEl.style.display = 'flex';

  const intervalId = setInterval(() => {
    count--;
    if (count > 0) {
      countdownEl.textContent = count;
    } else {
      clearInterval(intervalId);
      countdownEl.style.display = 'none';
      callback();
    }
  }, 1000);
}

function capturePhoto() {
  const { video, ctx } = elements;
  const yOffset = photoStage === 0 ? 0 : HALF;

  const videoWidth = video.videoWidth;
  const videoHeight = video.videoHeight;
  const targetAspect = WIDTH / HALF;
  const videoAspect = videoWidth / videoHeight;

  let sx, sy, sw, sh;

  if (videoAspect > targetAspect) {
    // Crop sides
    sh = videoHeight;
    sw = videoHeight * targetAspect;
    sx = (videoWidth - sw) / 2;
    sy = 0;
  } else {
    // Crop top/bottom
    sw = videoWidth;
    sh = videoWidth / targetAspect;
    sx = 0;
    sy = (videoHeight - sh) / 2;
  }

  ctx.save();
  ctx.translate(WIDTH, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(video, sx, sy, sw, sh, 0, yOffset, WIDTH, HALF);
  ctx.restore();

  photoStage++;

  if (photoStage === 1) {
    moveVideoToHalf(1);
    elements.takePhotoBtn.disabled = false;
  } else if (photoStage === 2) {
    finalizePhotoStrip();
  }
}

function finalizePhotoStrip() {
  const { video, ctx, takePhotoBtn, downloadBtn } = elements;
  video.style.display = 'none';

  const frame = new Image();
  frame.src = 'Assets/fish-photobooth/camerapage/frame.png';

  frame.onload = () => {
    ctx.drawImage(frame, 0, 0, WIDTH, HEIGHT);

    // Save final canvas to localStorage
    const dataURL = elements.canvas.toDataURL('image/png');
    localStorage.setItem('photoStrip', dataURL);

    // Navigate after slight delay to ensure canvas rendered
    setTimeout(() => {
      window.location.href = 'final.html';
    }, 50);
  };

  // Handle cached image where onload might not fire
  frame.complete && frame.onload(); 
}



function downloadPhoto() {
  const { canvas } = elements;

  canvas.toBlob(blob => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'photo-strip.png';
    a.click();
  }, 'image/png');
}

function setupCamera() {
  navigator.mediaDevices.getUserMedia({
    video: {
      width: { ideal: 2560 },
      height: { ideal: 1440 },
      facingMode: "user" // or "environment" for rear camera
    },
    audio: false
  })

    .then(stream => {
      elements.video.srcObject = stream;
      elements.video.play();
      moveVideoToHalf(0);
    })
    .catch(err => alert("Camera access failed: " + err));
}

function setupEventListeners() {
  const { takePhotoBtn, downloadBtn, video } = elements;

  takePhotoBtn.addEventListener('click', () => {
    if (photoStage > 1) return;
    takePhotoBtn.disabled = true;
    startCountdown(capturePhoto);
  });

  downloadBtn.addEventListener('click', downloadPhoto);

  window.addEventListener('resize', () => {
    if (photoStage === 0) moveVideoToHalf(0);
    else if (photoStage === 1) moveVideoToHalf(1);
  });
}

// --- Initialize ---
function initPhotoBooth() {
  setupCamera();
  setupEventListeners();
}

initPhotoBooth();


