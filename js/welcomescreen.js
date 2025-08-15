// ------------CLOSE WELCOME SCREEN----------------
const welcomeBtn = document.getElementById('welcome-btn');
const welcomeScreen = document.getElementById('welcome-screen');
const mainDisplay = document.getElementById('main-screen');
welcomeBtn.addEventListener('click', () => {
  welcomeScreen.style.display = 'none';
  mainDisplay.style.display = 'block';
})
// ------------------------------SEARCH---------------------
const search = document.querySelector('.search__icon')
search.addEventListener('click', () => {
  if (search.classList.contains('search__icon--active')) {
    search.classList.remove('search__icon--active')
  } else {
    search.classList.add('search__icon--active');
  }
})
