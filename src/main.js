
import './style.css';

document.querySelector('#app').innerHTML = `
  <div class="launcher">

    <header class="topbar">
      <div class="brand">
        <div class="brand-icon">H+</div>
        <div>
          <h2>HRMT PLUS</h2>
          <small>GAME LAUNCHER</small>
        </div>
      </div>
      <button class="settings" id="settings">⚙</button>
    </header>

    <main>
      <section class="welcome">
        <span class="status"><i></i> SYSTEM READY</span>
        <h1>YOUR WORLD.<br><span>YOUR RULES.</span></h1>
        <p>Welcome to your ultimate Minecraft experience.</p>
      </section>

      <section class="edition">
        <div class="section-title">
          <span>SELECT EDITION</span>
          <small>01 / 02</small>
        </div>

        <div class="edition-grid">
          <button class="edition-card active" data-edition="Java">
            <span class="edition-icon">☕</span>
            <b>JAVA EDITION</b>
            <small>PC EXPERIENCE</small>
          </button>

          <button class="edition-card" data-edition="Rust">
            <span class="edition-icon">⚡</span>
            <b>RUST EDITION</b>
            <small>MOBILE EXPERIENCE</small>
          </button>
        </div>
      </section>

      <section class="version-box">
        <div class="section-title">
          <span>GAME CONFIGURATION</span>
          <small>SETUP</small>
        </div>

        <label for="version">GAME VERSION</label>
        <select id="version">
          <option>1.21.11</option>
          <option>1.21.10</option>
          <option>1.21.8</option>
          <option>1.20.1</option>
          <option>Custom Version</option>
        </select>

        <div class="info-row">
          <span>EDITION</span>
          <b id="selected-edition">JAVA</b>
        </div>
        <div class="info-row">
          <span>LOADER</span>
          <b>VANILLA</b>
        </div>
      </section>

      <button class="play-button" id="play">
        <span>▶</span> PLAY GAME
      </button>

      <p class="notice" id="notice">
        Launcher interface preview — game engine not connected yet.
      </p>
    </main>

    <footer>
      <span>HRMT PLUS LAUNCHER</span>
      <span>VERSION 0.1.0</span>
    </footer>
  </div>
`;

let edition = 'Java';

document.querySelectorAll('.edition-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.edition-card')
      .forEach(item => item.classList.remove('active'));

    card.classList.add('active');
    edition = card.dataset.edition;

    document.querySelector('#selected-edition').textContent =
      edition.toUpperCase();
  });
});

document.querySelector('#play').addEventListener('click', () => {
  document.querySelector('#notice').textContent =
    'Game engine is not connected yet. Coming soon!';
});

document.querySelector('#settings').addEventListener('click', () => {
  alert('Settings panel coming soon!');
});

