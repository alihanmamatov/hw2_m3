const root = document.querySelector('.root');
const btn = document.querySelector('.btn');


btn.addEventListener('click', () => {
    const text = document.createElement('h3');
    text.textContent = 'message';
    text.style.color = 'blue'
    root.appendChild(text);
});