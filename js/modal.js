// --- modal.js ---
export function initModal() {
    const modal = document.getElementById('modal');
    const closeBtn = document.getElementById('close-modal');
    const tabs = document.querySelectorAll('.code-tab');
    const panels = document.querySelectorAll('.code-panel');
    const copyBtn = document.getElementById('copy-btn');
    
    let currentCode = ''; 

    closeBtn.addEventListener('click', () => modal.classList.remove('active'));

    modal.addEventListener('click', (e) => {
        if(e.target === modal) modal.classList.remove('active');
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            
            tab.classList.add('active');
            const target = tab.getAttribute('data-target');
            const activePanel = document.getElementById(`code-${target}`);
            activePanel.classList.add('active');
            currentCode = activePanel.querySelector('code').innerText;
        });
    });

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(currentCode).then(() => {
            const original = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="ph ph-check"></i> Copied!';
            copyBtn.style.color = '#27c93f';
            setTimeout(() => {
                copyBtn.innerHTML = original;
                copyBtn.style.color = '#ccc';
            }, 2000);
        });
    });

    return {
        open: (component) => {
            modal.classList.add('active');
            document.getElementById('modal-title').innerText = component.title;
            
            // 1. Injeta o HTML no Preview
            const previewContainer = document.getElementById('modal-preview');
            previewContainer.innerHTML = component.html;
            
            // 2. TORNANDO O COMPONENTE FUNCIONAL (Executando o JS)
            // Remove o script anterior (se existir) para não acumular
            const oldScript = document.getElementById('dynamic-component-script');
            if (oldScript) oldScript.remove();

            // Se o componente tiver JS válido, nós criamos uma tag script e rodamos!
            if (component.js && !component.js.includes('Nenhum JavaScript')) {
                const script = document.createElement('script');
                script.id = 'dynamic-component-script';
                // Envolvemos num try-catch para evitar que um erro de JS quebre o modal
                script.textContent = `
                    (function() {
                        try {
                            ${component.js}
                        } catch(e) { 
                            console.warn("Aviso: O componente precisa de interação específica.", e); 
                        }
                    })();
                `;
                document.body.appendChild(script);
            }
            
            // 3. Injeta o texto no Highlighter (VS Code area)
            document.querySelector('#code-html code').textContent = component.html.trim();
            document.querySelector('#code-css code').textContent = component.css.trim();
            document.querySelector('#code-js code').textContent = component.js.trim();
            
            tabs[0].click(); // Volta pra aba HTML
            
            if(window.Prism) Prism.highlightAll();
        }
    }
}