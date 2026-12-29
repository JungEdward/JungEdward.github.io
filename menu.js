// 手機版側邊選單：開啟、關閉、點選單外側關閉
const menu = document.getElementById('menu');
document.getElementById('menu-open').addEventListener('click', () => menu.showModal());
document.getElementById('menu-close').addEventListener('click', () => menu.close());
menu.addEventListener('click', (event) => { if (event.target === menu) menu.close(); });
window.matchMedia('(min-width: 866px)').addEventListener('change', (query) => { if (query.matches) menu.close(); });
