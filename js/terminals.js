// Simulated sessions. Lines starting with > are what Ravi types or clicks.
const SHELL = ['Amazon Linux', '[ec2-user@ip-172-31-0-10 ~]$ whoami', 'ec2-user'];
const FIRST = ["The authenticity of host 'PUBLIC-IP' can't be established.", 'Are you sure you want to continue connecting (yes/no/[fingerprint])?', '> yes'];
const TERMS = [
  [2, 'cmd', 'Command Prompt', ['C:\\Users\\Ravi> cd Downloads', 'C:\\Users\\Ravi\\Downloads>', '> ssh -i "key.pem" ec2-user@PUBLIC-IP', ...FIRST, ...SHELL]],
  [3, 'bash', 'Git Bash (MINGW64)', ['Ravi@HOME MINGW64 ~', '> cd ~/Downloads', '> chmod 400 key.pem', '> ssh -i "key.pem" ec2-user@PUBLIC-IP', ...FIRST, ...SHELL]],
  [4, 'moba', 'MobaXterm', ['> Session → SSH', '> Remote host: PUBLIC-IP', '> Username: ec2-user', '> Use private key: key.pem', '> OK', 'SSH session to ec2-user@PUBLIC-IP', ...SHELL]],
  [5, 'putty', 'PuTTY', ['> Host Name: ec2-user@PUBLIC-IP, port 22', '> Auth private key: key.ppk', '> Open', 'First time: check the host key, then click Accept', 'Using username "ec2-user".', 'Authenticating with public key', ...SHELL]]
];
for (const [step, kind, name, lines] of TERMS) {
  const box = document.createElement('article');
  box.className = 'term ' + kind;
  box.dataset.step = step;
  box.innerHTML = `<header><h3>${name}</h3><button aria-label="Replay ${name}">Replay</button></header><pre tabindex="0"></pre>`;
  const screen = box.querySelector('pre');
  const play = () => screen.replaceChildren(...lines.map((text, i) => {
    const line = document.createElement('span');
    line.textContent = text.replace(/^> /, '› ');
    if (text.startsWith('> ')) line.className = 'typed';
    line.style.animationDelay = i * 0.35 + 's';
    return line;
  }));
  box.querySelector('button').onclick = play;
  play();
  document.getElementById('terms').append(box);
}
