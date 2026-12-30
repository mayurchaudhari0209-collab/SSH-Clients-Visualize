# ssh-clients-visual

Ravi connects to his rented Mayur Shop (EC2) using CMD, Git Bash, MobaXterm or PuTTY. #Buildwithvinit

SSH = secure key-door, port 22 = staff entrance, .pem = shop key, ec2-user = shop manager, public IPv4 = shop address.

## Steps and commands

### 1. EC2 and key pair
Ravi’s shop is open. He has its address and has saved its only key.

An Amazon Linux EC2 instance is running with a public IPv4 address. SSH listens on TCP port 22. The .pem file is the private key.

```text
Keep key.pem private. Replace PUBLIC-IP with your instance address.
```

### 2. CMD
Ravi goes to the folder with his key and knocks on the staff entrance.

Windows OpenSSH authenticates you as ec2-user with the private key. On first connection, verify the host fingerprint, then type yes.

```text
cd %USERPROFILE%\Downloads
ssh -i "key.pem" ec2-user@PUBLIC-IP
```

### 3. Git Bash
Same door and key, different window.

Git Bash includes OpenSSH. If a permission error appears, restrict the key. On Windows, if chmod has no effect, use the icacls fix in step 7.

```text
cd ~/Downloads
chmod 400 key.pem
ssh -i "key.pem" ec2-user@PUBLIC-IP
```

### 4. MobaXterm
Ravi fills in a form instead of typing a command.

Create an SSH session on port 22 and attach the .pem key under Advanced SSH settings.

```text
Session → SSH
Remote host: PUBLIC-IP
Specify username: ec2-user
Advanced SSH settings → tick Use private key → select key.pem
OK
```

### 5. PuTTY
PuTTY needs the same key cut into a shape it understands.

PuTTYgen converts .pem to .ppk, PuTTY’s key format.

```text
PuTTYgen → Load (All Files) → key.pem → Save private key → key.ppk
PuTTY → Host Name: ec2-user@PUBLIC-IP, Port: 22
Connection → SSH → Auth (Credentials in newer versions) → key.ppk
Open
```

### 6. Security group
A guard lets in only visitors from Ravi’s current home address.

Add an inbound rule: SSH, TCP 22, source My IP. If your public IP changes, connections usually time out until you update the rule.

```text
EC2 → Security Groups → Edit inbound rules
SSH | TCP | 22 | My IP
```

### 7. Common errors
When the door stays shut, check the clue Ravi sees.

Permission denied (publickey): check username and key pair.
Timeout: check instance state, public IP and the My IP rule.
Unprotected key file: restrict file access.
Wrong username: use ec2-user on Amazon Linux.
Wrong key: use the key pair chosen at launch.

```text
Git Bash: chmod 400 key.pem
CMD: icacls key.pem /inheritance:r
CMD: icacls key.pem /grant:r "%USERNAME%:R"
Details: ssh -v -i "key.pem" ec2-user@PUBLIC-IP
```

### 8. Complete workflow
Ravi leaves home, passes the guard, shows his key and enters Mayur Shop.

Home computer → SSH client → Internet → Security Group port 22 → EC2 terminal. The private key proves identity and is never sent to the server.

```text
ssh -i "key.pem" ec2-user@PUBLIC-IP
```

## Terminal views
Four separate simulated windows (CMD, Git Bash, MobaXterm, PuTTY) show what a login looks like, each with Replay. They do not connect to anything. Edit them in `js/terminals.js`.

## Legend
🔑 authentication, ✉ SSH request, ✔ connected, ✖ blocked, 🔒 security filtering, 🔍 troubleshooting

## Run locally
Open `index.html`, or run `python -m http.server 8000` and visit http://localhost:8000

## Deploy to GitHub Pages
1. Push the contents of this folder to the root of a repository.
2. Settings → Pages → Deploy from a branch → `main`, `/ (root)`.
3. Open the URL shown there.

## Structure
    index.html      page and SVG diagram
    css/style.css   colors and layout
    js/app.js       step text and controls
    js/terminals.js four terminal views
    .nojekyll  LICENSE  README.md

## Customize
Edit text in the `STEPS` array, colors in `:root`, and shapes in the SVG. The 5-second delay is in `js/app.js`. The font loads from Google Fonts and falls back to system fonts offline.

Never commit your .pem or .ppk file.
