// [title, subtitle, plain words, technical, commands, watch]
const STEPS = [
['EC2 and key pair','The shop and its key','Ravi’s shop is open. He has its address and has saved its only key.','An Amazon Linux EC2 instance is running with a public IPv4 address. SSH listens on TCP port 22. The .pem file is the private key.','Keep key.pem private. Replace PUBLIC-IP with your instance address.','The shop, its staff entrance and the key file appear.'],
['CMD','Windows Command Prompt','Ravi goes to the folder with his key and knocks on the staff entrance.','Windows OpenSSH authenticates you as ec2-user with the private key. On first connection, verify the host fingerprint, then type yes.','cd %USERPROFILE%\\Downloads\nssh -i "key.pem" ec2-user@PUBLIC-IP','The key and request travel out; a green check shows success.'],
['Git Bash','Linux-style terminal','Same door and key, different window.','Git Bash includes OpenSSH. If a permission error appears, restrict the key. On Windows, if chmod has no effect, use the icacls fix in step 7.','cd ~/Downloads\nchmod 400 key.pem\nssh -i "key.pem" ec2-user@PUBLIC-IP','A second route to the same shop appears.'],
['MobaXterm','Click-and-connect session','Ravi fills in a form instead of typing a command.','Create an SSH session on port 22 and attach the .pem key under Advanced SSH settings.','Session → SSH\nRemote host: PUBLIC-IP\nSpecify username: ec2-user\nAdvanced SSH settings → tick Use private key → select key.pem\nOK','The MobaXterm route opens.'],
['PuTTY','Convert the key first','PuTTY needs the same key cut into a shape it understands.','PuTTYgen converts .pem to .ppk, PuTTY’s key format.','PuTTYgen → Load (All Files) → key.pem → Save private key → key.ppk\nPuTTY → Host Name: ec2-user@PUBLIC-IP, Port: 22\nConnection → SSH → Auth (Credentials in newer versions) → key.ppk\nOpen','The key passes through PuTTYgen, then PuTTY connects.'],
['Security group','Who may reach the door','A guard lets in only visitors from Ravi’s current home address.','Add an inbound rule: SSH, TCP 22, source My IP. If your public IP changes, connections usually time out until you update the rule.','EC2 → Security Groups → Edit inbound rules\nSSH | TCP | 22 | My IP','The lock guards the door. A red cross stops a new IP.'],
['Common errors','Find and fix','When the door stays shut, check the clue Ravi sees.','Permission denied (publickey): check username and key pair.\nTimeout: check instance state, public IP and the My IP rule.\nUnprotected key file: restrict file access.\nWrong username: use ec2-user on Amazon Linux.\nWrong key: use the key pair chosen at launch.','Git Bash: chmod 400 key.pem\nCMD: icacls key.pem /inheritance:r\nCMD: icacls key.pem /grant:r "%USERNAME%:R"\nDetails: ssh -v -i "key.pem" ec2-user@PUBLIC-IP','The magnifying glass checks each error.'],
['Complete workflow','From home to terminal','Ravi leaves home, passes the guard, shows his key and enters Mayur Shop.','Home computer → SSH client → Internet → Security Group port 22 → EC2 terminal. The private key proves identity and is never sent to the server.','ssh -i "key.pem" ec2-user@PUBLIC-IP','The request follows the whole journey and returns a success marker.']];

const $ = id => document.getElementById(id);
const map = $('map'), still = matchMedia('(prefers-reduced-motion: reduce)');
let step = 1, timer = null;
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function show(n) {
  const old = step;
  step = n;
  document.querySelectorAll('[data-s]').forEach(e => {
    const s = +e.dataset.s;
    e.classList.toggle('on', s <= n);
    e.classList.toggle('fresh', s === n && (n !== old || n === 1));
  });
  document.querySelectorAll('[data-m]').forEach(e => e.classList.toggle('on', +e.dataset.m === n));
  const [t, , plain, tech, cmd, watch] = STEPS[n - 1];
  $('caption').innerHTML = `<h2>Step ${n}: ${t}</h2><h3>In plain words</h3><p>${plain}</p><h3>Technical explanation</h3><p>${esc(tech).replace(/\n/g, '<br>')}</p><h3>Commands</h3><pre>${esc(cmd)}</pre><h3>Watch the picture</h3><p>${watch}</p>`;
  [...$('steps').children].forEach((b, i) => i === n - 1 ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  $('prev').disabled = n === 1;
  $('next').disabled = n === STEPS.length;
  document.querySelectorAll('.term').forEach(e => e.classList.toggle('active', +e.dataset.step === n));
  map.setCurrentTime(still.matches ? 1.5 : 0);
  if (still.matches) map.pauseAnimations(); else map.unpauseAnimations();
}
function stop() { clearInterval(timer); timer = null; $('play').textContent = 'Auto-play'; }
function go(n) { stop(); show(n); }

STEPS.forEach(([t, sub], i) => {
  const b = document.createElement('button');
  b.innerHTML = `${i + 1}. ${t}<small>${sub}</small>`;
  b.onclick = () => go(i + 1);
  $('steps').append(b);
});
$('prev').onclick = () => go(step - 1);
$('next').onclick = () => go(step + 1);
$('reset').onclick = () => go(1);
$('play').onclick = () => {
  if (timer) return stop();
  $('play').textContent = 'Pause';
  timer = setInterval(() => show(step % STEPS.length + 1), 5000);
};
$('theme').onclick = () => {
  const r = document.documentElement;
  r.dataset.theme = r.dataset.theme === 'light' ? 'dark' : 'light';
};
show(1);
