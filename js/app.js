import { components } from './registry.js';
import { initModal } from './modal.js';

document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('gallery');
    const dynamicStyles = document.getElementById('dynamic-styles');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    const modalController = initModal();

    // 1. Injetar todo o CSS dos componentes na tag <style> do head
    // Isso faz com que os componentes funcionem na galeria real.
    let allCss = '';
    components.forEach(comp => { allCss += comp.css + '\n'; });
    dynamicStyles.textContent = allCss;

    // 2. Renderizar a Galeria
    function renderGallery(filter = 'all') {
        gallery.innerHTML = '';
        
        const filtered = filter === 'all' 
            ? components 
            : components.filter(c => c.category === filter);

        filtered.forEach(comp => {
            const card = document.createElement('div');
            card.className = 'gallery-card';
            
            // O card renderiza o HTML real do componente
            card.innerHTML = `
                ${comp.html}
                <div class="card-title-hover">${comp.title}</div>
            `;
            
            // Bloqueia cliques dentro do componente para não atrapalhar o click do card
            card.children[0].style.pointerEvents = 'none';

            // Ao clicar, abre o modal Apple-style
            card.addEventListener('click', () => modalController.open(comp));
            
            gallery.appendChild(card);
        });
    }

    // 3. Sistema de Filtros do Topbar
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderGallery(e.target.getAttribute('data-filter'));
        });
    });
    

    // Render inicial
    renderGallery();
});