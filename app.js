const input = document.getElementById('leafInput');
const preview = document.getElementById('preview');
const history = document.getElementById('history');
const dialog = document.getElementById('pairDialog');

input.addEventListener('change', () => {
  const file = input.files && input.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    alert('Please choose an image file.');
    return;
  }
  const url = URL.createObjectURL(file);
  preview.innerHTML = '';
  const img = document.createElement('img');
  img.src = url;
  img.alt = 'Selected leaf photo preview';
  preview.appendChild(img);
  history.textContent = 'Photo selected: ' + file.name + '. Diagnosis is not connected yet.';
  document.getElementById('notice').textContent =
    'Photo preview ready. This starter does not claim to diagnose the plant; AI analysis and shared-device sync will be added after backend setup.';
});
function openPairing() { dialog.showModal(); }
document.getElementById('pairBtn').addEventListener('click', openPairing);
document.getElementById('pairBtn2').addEventListener('click', openPairing);
document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
document.getElementById('gotIt').addEventListener('click', () => dialog.close());
