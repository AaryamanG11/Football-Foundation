function setLayout(layout) {
    const container = document.querySelector('.video-container');

    container.classList.remove('laptop', 'tv');
    container.classList.add(layout);

    const toggle = document.querySelector('#layout-toggle');
    if (toggle) {
        toggle.checked = layout === 'tv';
    }

    const activeLayout = document.querySelector('#active-layout');
    if (activeLayout) {
        activeLayout.textContent = layout === 'tv' ? 'TV Layout' : 'Laptop Layout';
    }
}

function toggleLayout() {
    const toggle = document.querySelector('#layout-toggle');
    const nextLayout = toggle.checked ? 'tv' : 'laptop';

    localStorage.setItem('videoLayout', nextLayout);
    setLayout(nextLayout);
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLayout = localStorage.getItem('videoLayout') || 'laptop';
    setLayout(savedLayout);
});
