
const toggleSwitch = document.querySelector('.switch input');
const cardContainer = document.querySelector('.main');
const demoContainer = document.querySelector('.car');

if (toggleSwitch) {
  const applyLanguage = () => {
    if (cardContainer) {
      cardContainer.classList.toggle('show-hindi', toggleSwitch.checked);
    }

    if (demoContainer) {
      demoContainer.classList.toggle('show-hindi', toggleSwitch.checked);
    }

    const english = document.getElementById('eng');
    const hindi = document.getElementById('hin');
    if (english && hindi) {
      english.hidden = toggleSwitch.checked;
      hindi.hidden = !toggleSwitch.checked;
      toggleSwitch.setAttribute(
        'aria-label',
        toggleSwitch.checked ? 'Hindi selected' : 'English selected'
      );
    }
  };

  toggleSwitch.addEventListener('change', applyLanguage);
  applyLanguage();
}