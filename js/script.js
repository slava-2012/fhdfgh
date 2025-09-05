const canvas = document.getElementById('wheel');
const ctx = canvas.getContext('2d');
const spinBtn = document.getElementById('spin');
const input = document.getElementById('input');

let sectors = [];
let rotation = 0;

// Вспомогательные цвета
const colors = ['#6ec1ff', '#4080ff'];

// Отрисовка колеса
function drawWheel() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const center = canvas.width / 2;
  const radius = center - 5;
  const anglePerSector = (2 * Math.PI) / sectors.length;

  // Секторы
  sectors.forEach((label, i) => {
    const start = i * anglePerSector;
    const end = start + anglePerSector;

    // Сектор
    ctx.beginPath();
    const grad = ctx.createRadialGradient(center, center, 50, center, center, radius);
    grad.addColorStop(0, i % 2 === 0 ? '#4b5aff' : '#3d4dd4');
    grad.addColorStop(1, '#1a1d3a');
    ctx.fillStyle = grad;
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, end);
    ctx.closePath();
    ctx.fill();

    // Обводка между секторами
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.lineTo(
      center + radius * Math.cos(start),
      center + radius * Math.sin(start)
    );
    ctx.stroke();

    // Текст
    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(start + anglePerSector / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(label, radius - 20, 10);
    ctx.restore();
  });

  // Центр кнопки (визуальный элемент)
  const centerBtn = document.createElement('div');
  centerBtn.className = 'center-button';
  document.querySelector('.wheel-container').appendChild(centerBtn);
}

// Обновление фонариков
function drawLights() {
  const container = document.querySelector('.wheel-container');
  // Очистить старые фонарики
  container.querySelectorAll('.light').forEach(el => el.remove());

  const totalLights = 20;
  const radius = 205;

  for (let i = 0; i < totalLights; i++) {
    const angle = (2 * Math.PI / totalLights) * i;
    const x = 200 + radius * Math.cos(angle) - 8;
    const y = 200 + radius * Math.sin(angle) - 8;

    const light = document.createElement('div');
    light.className = 'light';
    light.style.left = `${x}px`;
    light.style.top = `${y}px`;
    container.appendChild(light);
  }
}


let lightInterval = null;
let currentLight = 0;

function animateLights() {
  const lights = document.querySelectorAll('.light');
  if (lights.length === 0) return;

  clearInterval(lightInterval);
  currentLight = 0;
  lightInterval = setInterval(() => {
    lights.forEach((light, index) => {
      light.style.opacity = index === currentLight ? '1' : '0.3';
    });
    currentLight = (currentLight + 1) % lights.length;
  }, 100);
}

function stopLights() {
  clearInterval(lightInterval);
  document.querySelectorAll('.light').forEach(light => {
    light.style.opacity = '1';
  });
}



// Обновление секторов и перерисовка
function updateSectors() {
  sectors = input.value.split('\n').map(s => s.trim()).filter(Boolean);
  document.querySelector('.center-button')?.remove();
  drawWheel();
  drawLights();
}

// Поворот и определение победителя
spinBtn.addEventListener('click', () => {
    if (sectors.length === 0) return;
  
    const tick = document.getElementById('tick-sound');
    tick.currentTime = 0;
    tick.play();
    const tick_click = document.getElementById('tick-click');
    tick_click.currentTime = 0;
    tick_click.play();
  
    const sectorAngle = 360 / sectors.length;
    const randomRotation = 360 * 5 + Math.random() * 360;
    rotation += randomRotation;
  
    canvas.style.transition = 'transform 4s cubic-bezier(0.33, 1, 0.68, 1)';
    canvas.style.transform = `rotate(${rotation}deg)`;
  
    animateLights();
  
    setTimeout(() => {
      stopLights();
  
      const normalizedRotation = rotation % 360;
      const index = Math.floor((sectors.length - (normalizedRotation / sectorAngle)) % sectors.length);
      highlightSector(index);
    }, 4000);
  });


// Обработка кликов по пресетам
document.querySelectorAll('.presets-list button').forEach(btn => {
  btn.addEventListener('click', () => {
    input.value = btn.getAttribute('data-preset').replace(/\\n/g, '\n');
    updateSectors();
  });
});

  
  

// Инициализация
input.value = "да\nнет\nда\nнет\nда\nнет\nда\nнет\nда\nнет";
input.addEventListener('input', updateSectors);
updateSectors();

// кейсы
// 
// 
// 
// 

const openBtn = document.getElementById('open-case');
const skinScroll = document.querySelector('.skin-scroll');

openBtn.addEventListener('click', () => {
  const totalWidth = skinScroll.scrollWidth;
  const visibleWidth = skinScroll.offsetWidth;
  const maxOffset = totalWidth - visibleWidth;
  
  const resultOffset = Math.random() * maxOffset;

  skinScroll.style.transition = 'transform 4s cubic-bezier(0.33, 1, 0.68, 1)';
  skinScroll.style.transform = `translateX(-${resultOffset}px)`;
});
