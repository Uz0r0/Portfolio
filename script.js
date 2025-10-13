const links = document.querySelectorAll('.scroll-link');
const sections = document.querySelectorAll('section');
const g = document.getElementById('greeting');
const btn = document.getElementById('askName');
const toggleBtn = document.getElementById('themeToggle');
const body = document.body;

const themes = ['blue', 'green', 'red', ]
let current = 0

links.forEach(link => {
  link.addEventListener('click', function (event) {
    event.preventDefault();

    const targetId = this.getAttribute('href'); 
    const targetSection = document.querySelector(targetId);

    targetSection.scrollIntoView({
      behavior: 'smooth',  
      block: 'center'     
    });
  });
});

window.onscroll = () => {
  const viewportMiddle = window.innerHeight / 2;

  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    let id = sec.getAttribute('id')

    if(rect.top <= viewportMiddle && rect.bottom >= viewportMiddle){
      links.forEach(link => link.classList.remove('active'));

      const activeLink = document.querySelector(`header nav a[href*='${id}']`);
      if (activeLink) activeLink.classList.add('active');
    }
  })
}

function showGreeting(name) {
  g.innerHTML = name ? `Hello, <br> ${name}! <br> It's nice to meet you`: 'Hello, <br> My name is <br> Uzar Keneshbekov <br> I’m frontend developer';
}

function askName() {
  const name = prompt('What is your name?');
  if (name) {
    localStorage.setItem('visitorName', name);
  } else {
    localStorage.removeItem('visitorName');
  }
  showGreeting(localStorage.getItem('visitorName'));
}

btn.addEventListener('click', askName);

showGreeting(localStorage.getItem('visitorName'));

const saved = localStorage.getItem('theme');
if (saved && themes.includes(saved)) {
  current = themes.indexOf(saved);
  body.classList.add(`${themes[current]}-theme`);
}

toggleBtn.addEventListener('click', () => {
  body.classList.remove(`${themes[current]}-theme`);

  current = (current + 1) % themes.length;

  body.classList.add(`${themes[current]}-theme`);

  localStorage.setItem('theme', themes[current]);
});