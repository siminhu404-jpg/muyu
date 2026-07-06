const CURSES = [
  "愿ta永远排在最长的那条队",
  "愿ta的外卖永远少一根筷子",
  "愿ta每次赶电梯都差一步关门",
  "愿ta的充电线只在特定角度能充电",
  "愿ta的WiFi永远差一格满信号",
  "愿ta永远记不住自己改过的密码",
  "愿ta的耳机线永远在口袋里打结",
  "愿ta每次自动保存都刚好没保存到",
  "愿ta的椅子永远有一条腿比较短",
  "愿ta穿白衣服的日子总会遇到酱汁",
  "愿ta的手机永远在49%时没有充电器",
  "愿ta永远买不到想要的尺码",
  "愿ta每次出门都发现钥匙忘在里面了",
  "愿ta的快递永远在ta不在家时派送",
  "愿ta永远踩到湿的地毯",
  "愿ta的鞋带每天至少松开三次",
  "愿ta永远找不到遥控器",
  "愿ta坐地铁永远没有空座到站就有人起来",
  "愿ta的伞永远在晴天找到在雨天消失",
  "愿ta泡的方便面永远刚好不够烫",
  "愿ta想打喷嚏的时候永远打不出来",
  "愿ta的塑料袋永远打不开",
  "愿ta贴膜永远有一个气泡",
  "愿ta的袜子永远找不到配对的那只",
  "愿ta的奶茶永远比预期少一口就没了",
  "愿ta被窝永远有一个角漏风",
  "愿ta的购物车永远在结算时显示库存不足",
  "愿ta每次想拍照手机都刚好没电",
  "愿ta的外卖永远比预计时间晚到20分钟",
  "愿ta的验证码永远输错第一次",
  "愿ta的耳机总有一边声音小一点",
  "愿ta的USB永远要插三次才能插对",
  "愿ta的纸巾永远在最需要时发现用完了",
  "愿ta排队结账时前面的人永远在找零钱",
  "愿ta的闹钟永远在最香的梦里响起",
  "愿ta的拉链永远在关键时刻卡住",
  "愿ta的指甲永远在没有指甲刀时劈裂",
  "愿ta的视频永远在高潮处开始缓冲",
  "愿ta打的永远都是长途绕路的司机",
  "愿ta逛超市永远推到轮子歪的推车",
  "愿ta的刘海永远在出门后才发现翘了",
  "愿ta抢红包永远手慢一步",
  "愿ta的衣服永远在洗完后发现口袋有纸巾",
  "愿ta点外卖永远忘记备注不要香菜",
  "愿ta永远在公共厕所遇到没纸的情况",
  "愿ta的咖啡永远在最忙的时候洒在键盘上",
  "愿ta的代码永远有一个复现不了的bug",
  "愿ta的需求永远在提测前一天被改",
  "愿ta的git merge永远有conflict",
  "愿ta的环境永远别人能跑自己跑不起来"
];

const EXECUTION_VERDICTS = [
  "罪名：太帅，影响社会稳定",
  "罪名：摸鱼过于专业，影响团队内卷氛围",
  "罪名：上班迟到累计超过地球一圈",
  "罪名：代码写得太烂，污染开源生态",
  "罪名：会议上说「我简单说两句」然后讲了一小时",
  "罪名：周五下午发版，全组陪加班",
  "罪名：甩锅技术一流，堪称锅王",
  "罪名：需求变更不写文档，口头传教",
  "罪名：吃饭吧唧嘴，扰乱公共秩序",
  "罪名：抢别人外卖，天理难容",
  "罪名：群里只发工作不发红包",
  "罪名：占着茅坑不拉屎——会议室订了不用",
  "罪名：空调开到16度，冻死同事不偿命",
  "罪名：带薪拉屎超过工时50%",
  "罪名：在安静的办公室外放短视频",
  "罪名：提需求不排优先级，全是P0",
  "罪名：review代码只说「改一下」不说改哪里",
  "罪名：每天问「在吗」不说正事",
  "罪名：周报写得比代码还多",
  "罪名：拍照比耶挡住别人的脸"
];

const NO_REASON_VERDICTS = [
  "无需理由，看不顺眼就是最大的理由",
  "不解释，拉出去毙了",
  "此人罪大恶极，罄竹难书，懒得写了",
  "罪名：存在本身就是一种挑衅",
  "经审议，直接枪毙，无需多言",
  "天意如此，不服上诉也没用",
  "无理由处决——就是这么任性",
  "本法官不想解释，退堂"
];

let meritCount = parseInt(localStorage.getItem('muyu_merit') || '0');
let history = JSON.parse(localStorage.getItem('muyu_history') || '[]');
let executeHistory = JSON.parse(localStorage.getItem('muyu_execute_history') || '[]');

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playKnockSound() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.frequency.setValueAtTime(800, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.1);
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 0.2);
}

function playGunshot() {
  const bufferSize = audioCtx.sampleRate * 0.3;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.05));
  }
  const source = audioCtx.createBufferSource();
  source.buffer = buffer;
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(0.6, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
  source.connect(gain);
  gain.connect(audioCtx.destination);
  source.start();
}

function playMagicSound() {
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc1.type = 'sine';
  osc2.type = 'triangle';
  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(audioCtx.destination);
  osc1.frequency.setValueAtTime(600, audioCtx.currentTime);
  osc1.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.2);
  osc1.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.5);
  osc2.frequency.setValueAtTime(800, audioCtx.currentTime);
  osc2.frequency.exponentialRampToValueAtTime(1600, audioCtx.currentTime + 0.3);
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
  osc1.start(audioCtx.currentTime);
  osc2.start(audioCtx.currentTime);
  osc1.stop(audioCtx.currentTime + 0.5);
  osc2.stop(audioCtx.currentTime + 0.5);
}

function init() {
  document.getElementById('merit-count').textContent = meritCount;
  renderHistory();
  renderExecuteHistory();

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`page-${tab.dataset.tab}`).classList.add('active');
    });
  });

  document.getElementById('muyu').addEventListener('click', hitMuyu);
  document.getElementById('cast-btn').addEventListener('click', castCurse);
  document.getElementById('target-name').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') castCurse();
  });
  document.getElementById('execute-btn').addEventListener('click', () => executeTarget(false));
  document.getElementById('random-execute-btn').addEventListener('click', () => executeTarget(true));
  document.getElementById('execute-name').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') executeTarget(false);
  });
  document.getElementById('execute-reason').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') executeTarget(false);
  });
}

function hitMuyu() {
  meritCount++;
  localStorage.setItem('muyu_merit', meritCount);
  document.getElementById('merit-count').textContent = meritCount;

  const muyu = document.getElementById('muyu');
  muyu.classList.remove('hit');
  void muyu.offsetWidth;
  muyu.classList.add('hit');

  createRipple();
  createMeritFloat();
  playKnockSound();

  if (navigator.vibrate) navigator.vibrate(30);
}

function createRipple() {
  const container = document.getElementById('ripple-container');
  const ripple = document.createElement('div');
  ripple.className = 'ripple';
  container.appendChild(ripple);
  setTimeout(() => ripple.remove(), 800);
}

function createMeritFloat() {
  const container = document.getElementById('merit-float');
  const float = document.createElement('div');
  float.className = 'merit-float';
  float.textContent = '功德 +1';
  float.style.left = `${Math.random() * 40 - 20}px`;
  container.appendChild(float);
  setTimeout(() => float.remove(), 1000);
}

function createMagicParticles() {
  const container = document.getElementById('magic-particles');
  const colors = ['#ffd700', '#ff6b00', '#8b00ff', '#00ffcc', '#ff1493'];
  const centerX = container.offsetWidth / 2;
  const centerY = container.offsetHeight / 2 - 40;

  const flash = document.createElement('div');
  flash.className = 'magic-wand-flash';
  container.appendChild(flash);
  setTimeout(() => flash.remove(), 600);

  for (let i = 0; i < 24; i++) {
    const particle = document.createElement('div');
    particle.className = 'magic-particle';
    const angle = (Math.PI * 2 * i) / 24;
    const distance = 80 + Math.random() * 100;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    particle.style.cssText = `
      left: ${centerX}px;
      top: ${centerY}px;
      background: ${colors[i % colors.length]};
      box-shadow: 0 0 6px ${colors[i % colors.length]};
      --tx: ${tx}px;
      --ty: ${ty}px;
    `;
    container.appendChild(particle);
    setTimeout(() => particle.remove(), 1000);
  }

  for (let i = 0; i < 16; i++) {
    const spark = document.createElement('div');
    spark.className = 'magic-spark';
    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 120;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    spark.style.cssText = `
      left: ${centerX}px;
      top: ${centerY}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      --tx: ${tx}px;
      --ty: ${ty}px;
      --rot: ${Math.random() * 360}deg;
      animation-delay: ${Math.random() * 0.2}s;
    `;
    container.appendChild(spark);
    setTimeout(() => spark.remove(), 1000);
  }
}

function castCurse() {
  const input = document.getElementById('target-name');
  const name = input.value.trim();
  if (!name) {
    input.focus();
    input.style.borderColor = '#ff6b6b';
    setTimeout(() => input.style.borderColor = '', 1000);
    return;
  }

  const curse = CURSES[Math.floor(Math.random() * CURSES.length)];
  const displayCurse = curse.replace('ta', name);

  document.querySelector('.curse-idle').classList.add('hidden');
  const result = document.getElementById('curse-result');
  result.classList.remove('hidden');
  document.getElementById('curse-target').textContent = `对 ${name} 施法`;
  document.getElementById('curse-text').textContent = `「${displayCurse}」`;

  result.style.animation = 'none';
  void result.offsetWidth;
  result.style.animation = 'curseReveal 0.5s ease-out';

  createMagicParticles();
  playMagicSound();

  history.unshift({ name, curse: displayCurse, time: new Date().toLocaleTimeString() });
  if (history.length > 20) history.pop();
  localStorage.setItem('muyu_history', JSON.stringify(history));
  renderHistory();
}

function executeTarget(useRandom) {
  const input = document.getElementById('execute-name');
  const reasonInput = document.getElementById('execute-reason');
  const name = input.value.trim();
  if (!name) {
    input.focus();
    input.style.borderColor = '#ff4444';
    setTimeout(() => input.style.borderColor = '', 1000);
    return;
  }

  let verdict;
  if (useRandom) {
    verdict = EXECUTION_VERDICTS[Math.floor(Math.random() * EXECUTION_VERDICTS.length)];
  } else {
    const customReason = reasonInput.value.trim();
    if (customReason) {
      verdict = `罪名：${customReason}`;
    } else {
      verdict = NO_REASON_VERDICTS[Math.floor(Math.random() * NO_REASON_VERDICTS.length)];
    }
  }

  document.querySelector('.execute-idle').classList.add('hidden');
  const result = document.getElementById('execute-result');
  result.classList.remove('hidden');
  document.getElementById('execute-target-name').textContent = name;
  document.getElementById('execute-verdict').textContent = verdict;

  const holesContainer = document.getElementById('bullet-holes');
  holesContainer.innerHTML = '';

  let shotCount = 0;
  const totalShots = 3;
  const shootInterval = setInterval(() => {
    playGunshot();

    const flash = document.createElement('div');
    flash.className = 'muzzle-flash';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 100);

    const hole = document.createElement('div');
    hole.className = 'bullet-hole';
    hole.style.left = `${30 + Math.random() * 40}%`;
    hole.style.top = `${20 + Math.random() * 60}%`;
    holesContainer.appendChild(hole);

    if (navigator.vibrate) navigator.vibrate(50);

    shotCount++;
    if (shotCount >= totalShots) {
      clearInterval(shootInterval);
    }
  }, 300);

  executeHistory.unshift({ name, verdict, time: new Date().toLocaleTimeString() });
  if (executeHistory.length > 20) executeHistory.pop();
  localStorage.setItem('muyu_execute_history', JSON.stringify(executeHistory));
  renderExecuteHistory();
}

function renderHistory() {
  const list = document.getElementById('history-list');
  list.innerHTML = history.map(h =>
    `<li><span class="name">${h.name}</span>: <span class="text">${h.curse}</span></li>`
  ).join('');
}

function renderExecuteHistory() {
  const list = document.getElementById('execute-history-list');
  list.innerHTML = executeHistory.map(h =>
    `<li><span class="name">${h.name}</span>: <span class="text">${h.verdict}</span></li>`
  ).join('');
}

document.addEventListener('DOMContentLoaded', init);
