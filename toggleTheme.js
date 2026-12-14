// Credit: Microsoft Edge search

//===[Variables]===\\

const body = document.body;
let button = document.querySelectorAll("button");
const toggleBtn = document.getElementById('themeBtn');
let header = document.querySelectorAll("header");
// Load saved theme from localStorage
const savedTheme = localStorage.getItem('theme');
let nav = document.querySelectorAll("NAV");
let main = document.querySelectorAll("MAIN");
let article = document.querySelectorAll("article");
let footer = document.querySelectorAll("footer");

//===[Programming]===\\

//===[Toggle Theme]===\\
if (savedTheme) {
    body.className = savedTheme;
    button.forEach(btn => {
        btn.className = savedTheme;
    })
    header.forEach(hdr => {
        hdr.className = savedTheme;
    })
    nav.forEach(nav => {
        nav.className = savedTheme;
    })
    main.forEach(main => {
        main.className = savedTheme;
    })
    article.forEach(art => {
        art.className = savedTheme;
    })
    footer.forEach(ftr => {
        ftr.className = savedTheme;
    })
    updateButtonText();
}else{
    body.className = "dark";
    button.forEach(btn => {
        btn.className = "dark";
    })
    header.forEach(hdr => {
        hdr.className = "dark";
    })
    nav.forEach(nav => {
        nav.className = "dark";
    })
    main.forEach(main => {
        main.className = "dark";
    })
    article.forEach(art => {
        art.className = "dark";
    })
    footer.forEach(ftr => {
        ftr.className = "dark";
    })
    updateButtonText();
}

// Toggle theme on button click
toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    body.classList.toggle('light');
    
    // Save current theme
    localStorage.setItem('theme', body.className);

    // toggle button theme and save
    button.forEach(btn =>{
        btn.classList.toggle('light');
        btn.classList.toggle('dark');
        localStorage.setItem('theme', btn.className);
    })
    header.forEach(hdr => {
        hdr.classList.toggle('light');
        hdr.classList.toggle('dark');
        localStorage.setItem('theme', hdr.className);
    })
    nav.forEach(nav => {
        nav.classList.toggle('light');
        nav.classList.toggle('dark');
        localStorage.setItem('theme', nav.className);
    })
    main.forEach(main => {
        main.classList.toggle('light');
        main.classList.toggle('dark');
        localStorage.setItem('theme', main.className);
    })
    article.forEach(art => {
        art.classList.toggle('light');
        art.classList.toggle('dark');
        localStorage.setItem('theme', art.className);
    })
    footer.forEach(ftr => {
        ftr.classList.toggle('light');
        ftr.classList.toggle('dark');
        localStorage.setItem('theme', ftr.className);
    })
    updateButtonText();
});

//===[Functions]===\\

// Update button text based on current theme
function updateButtonText() {
    if (body.classList.contains('dark')) {
        toggleBtn.textContent = 'Switch to Light Mode';
    } else {
        toggleBtn.textContent = 'Switch to Dark Mode';
    }
}