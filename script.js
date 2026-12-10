// 1. Live CSS Color Theme Switcher with LocalStorage Persistence
const root = document.documentElement;
const themeButtons = document.querySelectorAll("[data-theme-btn]");

function applyTheme(themeName) {
  root.setAttribute("data-theme", themeName);
  localStorage.setItem("austine-portfolio-theme", themeName);

  themeButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeBtn === themeName);
  });
}

// Load saved color theme on startup
const savedTheme = localStorage.getItem("austine-portfolio-theme");
if (savedTheme) {
  applyTheme(savedTheme);
}

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeBtn));
});

// 2. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// 3. Interactive Y2 Port & Protocol Security Lookup
const portDatabase = {
  21: { service: "FTP (File Transfer Protocol)", risk: "High Risk", note: "Transmits credentials in plaintext. Replace with SFTP (Port 22)." },
  22: { service: "SSH / SFTP", risk: "Secure (If Hardened)", note: "Encrypted remote shell. Disable root login and enforce key-based authentication." },
  23: { service: "Telnet", risk: "Critical Risk", note: "Unencrypted remote access vulnerable to packet sniffing. Disable immediately." },
  25: { service: "SMTP (Email Routing)", risk: "Moderate Risk", note: "Requires SPF, DKIM, and TLS encryption to prevent spoofing and relay abuse." },
  53: { service: "DNS (Domain Name System)", risk: "Monitored", note: "Essential resolution service; monitor in Wireshark for tunneling or cache poisoning." },
  80: { service: "HTTP (Unencrypted Web)", risk: "Moderate Risk", note: "Traffic is visible in transit. Redirect all web requests to HTTPS (Port 443)." },
  443: { service: "HTTPS (TLS Encrypted Web)", risk: "Secure Standard", note: "Protects web confidentiality and integrity using SSL/TLS certificates." },
  3306: { service: "MySQL Database", risk: "High Exposure Risk", note: "Never expose directly to the public internet; bind to localhost or internal VLAN." },
  3389: { service: "RDP (Remote Desktop)", risk: "High Risk", note: "Frequent brute-force target. Place behind a VPN and enforce Network Level Authentication." }
};

const portInput = document.getElementById("portInput");
const checkPortBtn = document.getElementById("checkPortBtn");
const portResult = document.getElementById("portResult");

function inspectPort() {
  const port = parseInt(portInput.value, 10);
  if (!port || port < 1 || port > 65535) {
    portResult.innerHTML = "Please enter a valid TCP/UDP port between <strong>1</strong> and <strong>65535</strong>.";
    return;
  }

  const entry = portDatabase[port];
  if (entry) {
    portResult.innerHTML = `
      <strong>Port ${port} — ${entry.service}</strong><br>
      <span>Status: <strong>${entry.risk}</strong></span> • ${entry.note}
    `;
  } else {
    portResult.innerHTML = `
      <strong>Port ${port}</strong> is not in the quick Y2 common-ports list. Verify whether it is an ephemeral port (49152–65535) or an unapproved service using <code>netstat</code> / <code>ss</code>.
    `;
  }
}

checkPortBtn.addEventListener("click", inspectPort);
portInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") inspectPort();
});

// 4. Dynamic Footer Year
document.getElementById("year").textContent = new Date().getFullYear();
