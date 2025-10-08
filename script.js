const links = document.querySelectorAll('.scroll-link');
const sections = document.querySelectorAll('section');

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

function navToProjects() {
    const targetSection = document.querySelector('#Projects');
    targetSection.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
  });
}