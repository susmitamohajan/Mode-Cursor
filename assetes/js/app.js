// Cursor
let cursor = document.querySelector('.cursor');
let cursorSm = document.querySelector('.cursorSm');

const customCursor = (event) => {
       const {pageX : left} = event; 
       const {pageY : top} = event;
       
       console.log(cursor.style.top = top + "px");
       console.log(cursor.style.left = left + "px"); 

       console.log(cursorSm.style.top = top + "px");
       console.log(cursorSm.style.left = left + "px"); 
}

window.addEventListener('mousemove' , customCursor);




// DOM Element selection
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebar = document.getElementById('sidebar');
const mainContent = document.getElementById('mainContent');
const themeToggle = document.getElementById('themeToggle');

// 1. SIDEBAR TOGGLE FUNCTIONALITY
sidebarToggle.addEventListener('click', () => {
    if (window.innerWidth > 768) {
        // Desktop view: toggle classes
        sidebar.classList.toggle('close');
        mainContent.classList.toggle('full-width');
    } else {
        // Mobile view: toggle open class
        sidebar.classList.toggle('open');
    }
});

// 2. DARK/LIGHT MODE TOGGLE FUNCTIONALITY
// Check for saved user preference in localStorage
// const currentTheme = localStorage.getItem('theme');
// if (currentTheme) {
//     document.documentElement.setAttribute('data-theme', currentTheme);
//     if (currentTheme === 'dark') {
//         themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; // Sun icon for light mode option
//     }
// }

// themeToggle.addEventListener('click', () => {
//     let theme = document.documentElement.getAttribute('data-theme');
    
//     if (theme === 'dark') {
//         document.documentElement.setAttribute('data-theme', 'light');
//         localStorage.setItem('theme', 'light');
//         themeToggle.innerHTML = '<i class="fas fa-moon"></i>'; // Moon icon
//     } else {
//         document.documentElement.setAttribute('data-theme', 'dark');
//         localStorage.setItem('theme', 'dark');
//         themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; // Sun icon
//     }
// });







if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
}


themeToggle.addEventListener('click', () => {
    
    
    document.body.classList.toggle('dark-mode');
    

    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light'); 
    }
});