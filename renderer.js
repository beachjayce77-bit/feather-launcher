const versionSelect = document.getElementById('versionSelect');
const javaPath = document.getElementById('javaPath');
const minMemory = document.getElementById('minMemory');
const maxMemory = document.getElementById('maxMemory');
const gameDir = document.getElementById('gameDir');
const jarPath = document.getElementById('jarPath');
const launchBtn = document.getElementById('launchBtn');
const launchStatus = document.getElementById('launchStatus');
const closeBtn = document.getElementById('close');
const minimizeBtn = document.getElementById('minimize');

launchBtn.addEventListener('click', async () => {
  launchBtn.disabled = true;
  launchStatus.className = 'launch-status';
  launchStatus.textContent = 'Starting Minecraft...';

  try {
    const result = await window.launcher.launch({
      javaPath: javaPath.value,
      minMemory: minMemory.value,
      maxMemory: maxMemory.value,
      gameDir: gameDir.value,
      jarPath: jarPath.value,
      version: versionSelect.value,
      profileName: 'Default'
    });

    launchStatus.classList.add('is-success');
    launchStatus.textContent = `Process started (PID ${result.pid})`;
  } catch (error) {
    launchStatus.classList.add('is-error');
    launchStatus.textContent = error.message || 'Could not start Minecraft.';
  } finally {
    launchBtn.disabled = false;
  }
});

closeBtn.addEventListener('click', () => {
  window.launcher.closeWindow();
});

minimizeBtn.addEventListener('click', () => {
  window.launcher.minimizeWindow();
});

versionSelect.addEventListener('change', () => {
  launchStatus.className = 'launch-status';
  launchStatus.textContent = 'Ready when you are';
});
