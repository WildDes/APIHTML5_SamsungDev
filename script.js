'use strict';
const video = document.querySelector('#video');
const input = document.querySelector('#archivo');
const controls = document.querySelector('fieldset');
const statusText = document.querySelector('#estado');
let source;

function reset() {
  controls.disabled = true;
  video.pause();
  video.removeAttribute('src');
  video.load();
  if (source) URL.revokeObjectURL(source);
  source = null;
}

input.addEventListener('change', () => {
  const file = input.files[0];
  if (!file) return;
  reset();
  input.value = '';
  if (!file.type.startsWith('video/') || !file.size) {
    statusText.textContent = 'Selecciona un archivo de vídeo no vacío.';
    return;
  }
  statusText.textContent = 'Cargando vídeo…';
  source = URL.createObjectURL(file);
  video.src = source;
});

video.addEventListener('canplay', () => {
  if (!source || video.currentSrc !== source) return;
  controls.disabled = false;
  statusText.textContent = 'Vídeo listo.';
});
video.addEventListener('error', () => {
  if (!source || !video.error) return;
  reset();
  statusText.textContent = 'No se puede reproducir este archivo. Prueba otro formato.';
});
document.querySelector('#play').addEventListener('click', async () => {
  const current = source;
  try {
    await video.play();
  } catch (error) {
    if (current === source && error.name !== 'AbortError')
      statusText.textContent = 'No se pudo iniciar la reproducción.';
  }
});
document.querySelector('#pause').addEventListener('click', () => video.pause());
document.querySelector('#volumen').addEventListener('input', event => {
  video.volume = Math.min(1, Math.max(0, event.target.valueAsNumber / 100));
});
