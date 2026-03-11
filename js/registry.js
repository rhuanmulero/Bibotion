export const components = [
    // ==========================================
    // 🔘 CATEGORIA: BUTTONS (10 Exemplos)
    // ==========================================
    {
        id: "btn-swipe-reveal", category: "buttons", title: "Swipe Reveal Arrow",
        html: `
<button class="c-btn-swipe">
    <span class="text">Checkout</span>
    <i class="ph ph-arrow-right icon"></i>
</button>`,
        css: `
.c-btn-swipe { 
    background: #fff; 
    color: #000; 
    padding: 12px 24px; 
    border-radius: 99px; 
    border: none; 
    font-weight: 600; 
    font-size: 15px; 
    cursor: pointer; 
    display: flex; 
    align-items: center; 
    gap: 8px; 
    overflow: hidden; 
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
}
.c-btn-swipe .text { 
    transform: translateX(12px); 
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
}
.c-btn-swipe .icon { 
    font-size: 18px; 
    opacity: 0; 
    transform: translateX(-10px); 
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
}
.c-btn-swipe:hover { 
    padding-right: 20px; 
    padding-left: 28px; 
}
.c-btn-swipe:hover .text { transform: translateX(0); }
.c-btn-swipe:hover .icon { opacity: 1; transform: translateX(0); }`,
        js: `// Efeito puramente via CSS usando overflow e transform.`
    },
    {
        id: "btn-glow-border", category: "buttons", title: "Glow Border",
        html: `
<button class="c-btn-glow">
    <span>Get Started</span>
</button>`,
        css: `
.c-btn-glow { 
    position: relative; 
    padding: 12px 28px; 
    border-radius: 99px; 
    background: #050505; 
    color: #fff; 
    font-weight: 500; 
    border: 1px solid rgba(255, 255, 255, 0.1); 
    cursor: pointer; 
    overflow: hidden; 
    transition: border-color 0.3s ease; 
}
.c-btn-glow span { 
    position: relative; 
    z-index: 2; 
}
.c-btn-glow::before { 
    content: ''; 
    position: absolute; 
    top: 50%; left: 50%; 
    width: 100%; height: 100%; 
    background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 60%); 
    transform: translate(-50%, -50%) scale(0); 
    opacity: 0; 
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease; 
    z-index: 1; 
}
.c-btn-glow:hover::before { 
    transform: translate(-50%, -50%) scale(2); 
    opacity: 0.15; 
}
.c-btn-glow:hover { border-color: rgba(255, 255, 255, 0.4); }`,
        js: `// Efeito de iluminação radial via CSS pseudo-elementos.`
    },
    {
        id: "btn-magnetic", category: "buttons", title: "Magnetic Hover",
        html: `
<button class="c-btn-magnetic">
    <span class="mag-text">Magnetize</span>
</button>`,
        css: `
.c-btn-magnetic { 
    background: rgba(255, 255, 255, 0.05); 
    color: #fff; 
    padding: 16px 32px; 
    border-radius: 99px; 
    border: 1px solid rgba(255, 255, 255, 0.1); 
    font-weight: 500; 
    cursor: pointer; 
    transition: background 0.3s ease, transform 0.1s ease-out; 
}
.c-btn-magnetic:hover { background: rgba(255, 255, 255, 0.1); }
.mag-text { 
    display: inline-block; 
    transition: transform 0.1s ease-out; 
    pointer-events: none; 
}`,
        js: `
document.querySelectorAll('.c-btn-magnetic').forEach(btn => {
    const text = btn.querySelector('.mag-text');
    
    btn.onmousemove = function(e) {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        btn.style.transform = \`translate(\${x * 0.3}px, \${y * 0.3}px)\`;
        if(text) text.style.transform = \`translate(\${x * 0.2}px, \${y * 0.2}px)\`;
    };
    
    btn.onmouseleave = function() {
        btn.style.transform = 'translate(0px, 0px)';
        if(text) text.style.transform = 'translate(0px, 0px)';
    };
});`
    },
    {
        id: "btn-liquid", category: "buttons", title: "Liquid Fill",
        html: `
<button class="c-btn-liquid">
    <span>Confirm</span>
</button>`,
        css: `
.c-btn-liquid { 
    position: relative; 
    padding: 12px 32px; 
    border-radius: 99px; 
    background: transparent; 
    color: #fff; 
    border: 1px solid rgba(255,255,255,0.2); 
    overflow: hidden; cursor: pointer; 
    font-weight: 500; transition: color 0.4s; 
}
.c-btn-liquid span { position: relative; z-index: 2; }
.c-btn-liquid::after { 
    content: ''; 
    position: absolute; 
    bottom: -50px; left: 0; 
    width: 100%; height: 100%; 
    background: #fff; 
    border-radius: 50%; 
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1); 
    z-index: 1; 
}
.c-btn-liquid:hover { color: #000; }
.c-btn-liquid:hover::after { 
    bottom: 0; 
    border-radius: 0; 
    transform: scaleY(1.5); 
}`,
        js: `// Preenchimento animado arredondado fingindo ser um líquido.`
    },
    {
        id: "btn-icon-expand", category: "buttons", title: "Icon to Pill",
        html: `
<button class="c-btn-icon-expand">
    <i class="ph ph-plus"></i>
    <span class="text">Create New</span>
</button>`,
        css: `
.c-btn-icon-expand { 
    width: 48px; height: 48px; 
    border-radius: 24px; 
    background: #fff; color: #000; 
    border: none; cursor: pointer; 
    display: flex; align-items: center; 
    overflow: hidden; 
    transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
    white-space: nowrap; 
}
.c-btn-icon-expand i { 
    min-width: 48px; font-size: 20px; 
    display: flex; justify-content: center; 
}
.c-btn-icon-expand .text { 
    font-weight: 600; font-size: 15px; 
    opacity: 0; transition: opacity 0.3s 0.1s; 
}
.c-btn-icon-expand:hover { width: 160px; }
.c-btn-icon-expand:hover .text { opacity: 1; }`,
        js: `// Botão que começa como círculo e expande para cápsula no hover.`
    },
    {
        id: "btn-3d-push", category: "buttons", title: "3D Tactile Push",
        html: `
<button class="c-btn-3d">
    Press Me
</button>`,
        css: `
.c-btn-3d { 
    background: #222; color: #fff; 
    padding: 14px 28px; border-radius: 12px; 
    border: 1px solid #333; 
    box-shadow: 0 6px 0 #111, 0 10px 20px rgba(0,0,0,0.5); 
    font-weight: 600; cursor: pointer; 
    transition: all 0.15s ease; 
}
.c-btn-3d:active { 
    transform: translateY(6px); 
    box-shadow: 0 0px 0 #111, 0 4px 10px rgba(0,0,0,0.5); 
}`,
        js: `// Efeito de clique físico alterando translateY e box-shadow vertical.`
    },
    {
        id: "btn-pulse-ring", category: "buttons", title: "Pulse Ring",
        html: `
<button class="c-btn-pulse">
    Live Now
</button>`,
        css: `
.c-btn-pulse { 
    background: rgba(239, 68, 68, 0.1); 
    color: #ef4444; 
    border: 1px solid rgba(239, 68, 68, 0.3); 
    padding: 10px 24px; 
    border-radius: 99px; 
    cursor: pointer; 
    position: relative; 
    font-weight: 600; 
}
.c-btn-pulse::before { 
    content: ''; position: absolute; inset: 0; 
    border-radius: 99px; border: 1px solid #ef4444; 
    animation: pulse 2s infinite; 
}
@keyframes pulse { 
    0% { transform: scale(1); opacity: 0.8; } 
    100% { transform: scale(1.4); opacity: 0; } 
}`,
        js: `// Animation keyframes no pseudo-elemento para criar ondas.`
    },
    {
        id: "btn-text-swap", category: "buttons", title: "Text Swap",
        html: `
<button class="c-btn-swap">
    <span class="default">Download</span>
    <span class="hover">14.2 MB</span>
</button>`,
        css: `
.c-btn-swap { 
    background: #fff; color: #000; 
    padding: 12px 28px; border-radius: 8px; 
    border: none; font-weight: 600; 
    cursor: pointer; position: relative; 
    overflow: hidden; display: inline-flex; 
    justify-content: center; width: 130px; 
}
.c-btn-swap span { 
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
    position: absolute; 
}
.c-btn-swap .default { transform: translateY(0); }
.c-btn-swap .hover { transform: translateY(40px); opacity: 0; }
.c-btn-swap:hover .default { transform: translateY(-40px); opacity: 0; }
.c-btn-swap:hover .hover { transform: translateY(0); opacity: 1; }`,
        js: `// Troca suave de conteúdo de texto deslizando no eixo Y.`
    },
    {
        id: "btn-blur-glass", category: "buttons", title: "Frosted Glass",
        html: `
<button class="c-btn-frosted">
    <i class="ph ph-aperture"></i> Focus
</button>`,
        css: `
.c-btn-frosted { 
    background: rgba(255, 255, 255, 0.02); 
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); 
    color: #fff; padding: 12px 24px; 
    border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.1); 
    font-weight: 500; display: flex; align-items: center; 
    gap: 8px; cursor: pointer; transition: all 0.3s; 
}
.c-btn-frosted:hover { 
    background: rgba(255, 255, 255, 0.1); 
    box-shadow: 0 10px 30px rgba(0,0,0,0.3); 
    transform: translateY(-2px); 
}`,
        js: `// Botão padrão com glassmorphism fortíssimo.`
    },
    {
        id: "btn-outline-fill", category: "buttons", title: "Outline to Solid",
        html: `
<button class="c-btn-outline">
    Upgrade
</button>`,
        css: `
.c-btn-outline { 
    background: transparent; color: #888; 
    padding: 12px 32px; border-radius: 99px; 
    border: 1px solid rgba(255,255,255,0.1); 
    font-weight: 500; cursor: pointer; 
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
}
.c-btn-outline:hover { 
    background: #fff; color: #000; 
    border-color: #fff; transform: scale(1.05); 
}`,
        js: `// Transição ultra minimalista de ghost para solid com scale.`
    },

    // ==========================================
    // 🗂️ CATEGORIA: CARDS (10 Exemplos)
    // ==========================================
    {
        id: "card-vision-os", category: "cards", title: "VisionOS Card",
        html: `
<div class="c-card-vision">
    <div class="vision-content">
        <i class="ph ph-cube"></i>
        <h3>Spatial UI</h3>
        <p>Ultra-frosted glass reflection.</p>
    </div>
</div>`,
        css: `
.c-card-vision { 
    width: 260px; padding: 1px; border-radius: 32px; 
    background: linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%); 
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); 
}
.vision-content { 
    background: rgba(20, 20, 20, 0.3); 
    backdrop-filter: blur(40px); -webkit-backdrop-filter: blur(40px); 
    padding: 32px 24px; border-radius: 31px; height: 100%; 
}
.c-card-vision:hover { transform: scale(1.05) translateY(-5px); }
.vision-content i { font-size: 32px; color: #fff; margin-bottom: 16px; display: block;}
.vision-content h3 { font-size: 20px; color: #fff; margin-bottom: 8px;}
.vision-content p { font-size: 14px; color: rgba(255,255,255,0.6); }`,
        js: `// Borda interna brilhante no topo com linear-gradient e padding de 1px.`
    },
    {
        id: "card-bento", category: "cards", title: "Bento Grid Item",
        html: `
<div class="c-bento-item">
    <div class="bento-bg"></div>
    <div class="bento-content">
        <div class="icon-wrap"><i class="ph ph-chart-line-up"></i></div>
        <h4>Analytics</h4>
    </div>
</div>`,
        css: `
.c-bento-item { 
    width: 200px; height: 200px; position: relative; 
    border-radius: 32px; border: 1px solid rgba(255,255,255,0.05); 
    background: #0a0a0a; overflow: hidden; cursor: pointer; 
}
.bento-bg { 
    position: absolute; inset: 0; 
    background: radial-gradient(circle at bottom right, rgba(80, 80, 80, 0.3), transparent 60%); 
    opacity: 0; transition: opacity 0.5s; 
}
.c-bento-item:hover .bento-bg { opacity: 1; }
.bento-content { 
    position: relative; padding: 24px; height: 100%; 
    display: flex; flex-direction: column; 
    justify-content: space-between; z-index: 2; 
}
.icon-wrap { 
    width: 40px; height: 40px; 
    background: rgba(255,255,255,0.1); border-radius: 50%; 
    display: flex; align-items: center; justify-content: center; 
    font-size: 20px; color: #fff; transition: transform 0.4s; 
}
.c-bento-item:hover .icon-wrap { 
    transform: scale(1.15) rotate(-5deg); 
    background: #fff; color: #000; 
}
.bento-content h4 { color: #fff; font-size: 18px; }`,
        js: `// Estilo de interface em blocos (Bento Box).`
    },
    {
        id: "card-parallax", category: "cards", title: "3D Parallax Tilt",
        html: `
<div class="c-card-3d">
    <div class="inner-element">
        <i class="ph ph-rocket"></i>
        <h3>Hover Me</h3>
    </div>
</div>`,
        css: `
.c-card-3d { 
    width: 220px; height: 280px; background: #111; 
    border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; 
    display: flex; align-items: center; justify-content: center; 
    transform-style: preserve-3d; transition: transform 0.2s; cursor: pointer; 
}
.inner-element { 
    transform: translateZ(40px); text-align: center; pointer-events: none;
}
.inner-element i { font-size: 48px; color: #fff; margin-bottom: 12px; }
.inner-element h3 { color: #888; font-weight: 500; }`,
        js: `
document.querySelectorAll('.c-card-3d').forEach(card => {
    card.onmousemove = function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        card.style.transform = \`perspective(1000px) rotateX(\${-y / 10}deg) rotateY(\${x / 10}deg)\`;
    };
    
    card.onmouseleave = function() {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    };
});`
    },
    {
        id: "card-wallet", category: "cards", title: "Apple Card Wallet",
        html: `
<div class="c-card-wallet">
    <div class="chip"><i class="ph ph-cpu"></i></div>
    <div class="brand">MotionPay</div>
</div>`,
        css: `
.c-card-wallet { 
    width: 280px; height: 170px; 
    background: linear-gradient(135deg, #eee 0%, #aaa 100%); 
    border-radius: 16px; padding: 24px; 
    display: flex; flex-direction: column; justify-content: space-between; 
    box-shadow: 0 20px 40px rgba(0,0,0,0.5); 
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); cursor: pointer; 
}
.c-card-wallet:hover { transform: translateY(-10px) rotateX(5deg); }
.chip { 
    width: 40px; height: 30px; 
    background: rgba(0,0,0,0.1); border-radius: 6px; 
    display: flex; align-items: center; justify-content: center; 
    font-size: 20px; color: #333; 
}
.brand { text-align: right; color: #222; font-weight: 600; font-size: 18px; letter-spacing: 1px; }`,
        js: `// Imitação de cartão de crédito metálico/titânio.`
    },
    {
        id: "card-music-player", category: "cards", title: "Mini Player",
        html: `
<div class="c-music-player">
    <div class="art"><i class="ph ph-music-notes"></i></div>
    <div class="info">
        <h4>Lofi Chill</h4>
        <p>Motion Beats</p>
    </div>
    <button class="play-btn"><i class="ph ph-play-fill"></i></button>
</div>`,
        css: `
.c-music-player { 
    background: rgba(20,20,20,0.8); backdrop-filter: blur(20px); 
    border-radius: 100px; padding: 8px 24px 8px 8px; 
    display: flex; align-items: center; gap: 16px; 
    border: 1px solid rgba(255,255,255,0.05); 
}
.art { 
    width: 48px; height: 48px; 
    background: linear-gradient(45deg, #ff007a, #7a00ff); 
    border-radius: 50%; display: flex; align-items: center; 
    justify-content: center; font-size: 24px; color: #fff; 
}
.info h4 { color: #fff; font-size: 14px; }
.info p { color: #888; font-size: 12px; }
.play-btn { 
    margin-left: auto; width: 36px; height: 36px; 
    border-radius: 50%; background: #fff; color: #000; 
    border: none; cursor: pointer; transition: transform 0.2s; 
}
.play-btn:hover { transform: scale(1.1); }`,
        js: `// Formato em pílula muito usado no Dynamic Island ou widgets.`
    },
    {
        id: "card-glow-hover", category: "cards", title: "Border Glow Reveal",
        html: `
<div class="c-glow-card">
    <div class="glow-content">
        <h4>Pro Plan</h4>
        <p>$29/mo</p>
    </div>
</div>`,
        css: `
.c-glow-card { 
    width: 200px; padding: 2px; border-radius: 24px; 
    background: rgba(255,255,255,0.05); position: relative; 
    overflow: hidden; cursor: pointer; transition: transform 0.3s; 
}
.c-glow-card::before { 
    content: ''; position: absolute; top: -50%; left: -50%; 
    width: 200%; height: 200%; 
    background: conic-gradient(from 0deg, transparent 0%, rgba(255,255,255,0.8) 10%, transparent 20%); 
    animation: rotate 4s linear infinite; opacity: 0; transition: opacity 0.3s; 
}
.c-glow-card:hover::before { opacity: 1; }
@keyframes rotate { 100% { transform: rotate(360deg); } }
.glow-content { 
    background: #111; border-radius: 22px; 
    padding: 32px 24px; height: 100%; position: relative; 
    z-index: 2; text-align: center; 
}
.glow-content h4 { color: #fff; margin-bottom: 8px; }
.glow-content p { color: #888; font-size: 24px; }`,
        js: `// O pseudo-elemento que roda cria o efeito de luz passeando pela borda no hover.`
    },
    {
        id: "card-article-zoom", category: "cards", title: "Article Image Zoom",
        html: `
<div class="c-article-card">
    <div class="bg-img"></div>
    <div class="content">
        <span>Design</span>
        <h3>Apple Aesthetics</h3>
    </div>
</div>`,
        css: `
.c-article-card { 
    width: 280px; height: 320px; border-radius: 24px; 
    overflow: hidden; position: relative; cursor: pointer; 
}
.bg-img { 
    position: absolute; inset: 0; 
    background: #222 url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="%23333"/></svg>') center/cover; 
    transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1); 
}
.c-article-card:hover .bg-img { transform: scale(1.1); }
.content { 
    position: absolute; inset: 0; padding: 24px; 
    display: flex; flex-direction: column; justify-content: flex-end; 
    background: linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 60%); 
}
.content span { 
    background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); 
    color: #fff; padding: 4px 12px; border-radius: 99px; 
    font-size: 12px; align-self: flex-start; margin-bottom: 12px; 
}
.content h3 { color: #fff; font-size: 20px; }`,
        js: `// Clássico card de blog/notícias com zoom suave na imagem de fundo.`
    },
    {
        id: "card-stat-trend", category: "cards", title: "Stat Trend Indicator",
        html: `
<div class="c-stat-card">
    <div class="head">
        <span>Revenue</span>
        <i class="ph ph-trend-up"></i>
    </div>
    <h2>$12,400</h2>
</div>`,
        css: `
.c-stat-card { 
    background: #0a0a0a; border: 1px solid rgba(255,255,255,0.05); 
    padding: 24px; border-radius: 20px; width: 220px; 
    box-shadow: 0 10px 30px rgba(0,0,0,0.5); 
    transition: background 0.3s; cursor: default; 
}
.c-stat-card:hover { background: #111; }
.head { 
    display: flex; justify-content: space-between; 
    align-items: center; color: #888; font-size: 14px; margin-bottom: 16px; 
}
.head i { 
    color: #4ade80; background: rgba(74, 222, 128, 0.1); 
    padding: 6px; border-radius: 50%; 
}
.c-stat-card h2 { color: #fff; font-size: 28px; font-weight: 600; }`,
        js: `// Card de dashboard analítico minimalista.`
    },
    {
        id: "card-stacking", category: "cards", title: "Stacking Pages",
        html: `
<div class="c-stack-card">
    <div class="front">
        <h4>Projects</h4>
        <p>3 Active</p>
    </div>
</div>`,
        css: `
.c-stack-card { position: relative; width: 200px; height: 140px; }
.front { 
    background: rgba(40,40,40,0.8); backdrop-filter: blur(10px); 
    border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; 
    width: 100%; height: 100%; position: relative; z-index: 3; 
    padding: 24px; transition: transform 0.4s; display: flex; 
    flex-direction: column; justify-content: center; align-items: center; cursor: pointer; 
}
.front h4 { color: #fff; }
.front p { color: #aaa; font-size: 14px; }
.c-stack-card::before, .c-stack-card::after { 
    content: ''; position: absolute; left: 0; width: 100%; height: 100%; 
    border-radius: 16px; border: 1px solid rgba(255,255,255,0.05); 
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
}
.c-stack-card::before { background: #1a1a1a; top: -10px; transform: scale(0.95); z-index: 2; }
.c-stack-card::after { background: #111; top: -20px; transform: scale(0.9); z-index: 1; }
.c-stack-card:hover .front { transform: translateY(10px); }
.c-stack-card:hover::before { transform: translateY(-5px) scale(0.95); }
.c-stack-card:hover::after { transform: translateY(-15px) scale(0.9); }`,
        js: `// Efeito visual de páginas empilhadas usando apenas CSS pseudo-elements.`
    },
    {
        id: "card-toast", category: "cards", title: "Toast Notification",
        html: `
<div class="c-toast">
    <i class="ph ph-check-circle"></i>
    <div>
        <h4>Saved</h4>
        <p>Your changes were applied.</p>
    </div>
</div>`,
        css: `
.c-toast { 
    display: flex; gap: 16px; align-items: center; 
    background: rgba(30,30,30,0.6); backdrop-filter: blur(16px); 
    padding: 16px 24px; border-radius: 16px; 
    border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 40px rgba(0,0,0,0.6); 
    cursor: pointer; animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1); 
}
@keyframes slideUp { 
    from { transform: translateY(40px); opacity: 0; } 
    to { transform: translateY(0); opacity: 1; } 
}
.c-toast i { font-size: 28px; color: #4ade80; }
.c-toast h4 { color: #fff; font-size: 15px; }
.c-toast p { color: #888; font-size: 13px; }`,
        js: `// Estilo de notificação flutuante que surge na tela (Toast).`
    },

    // ==========================================
    // 🧭 CATEGORIA: NAVIGATION (10 Exemplos)
    // ==========================================
    {
        id: "nav-expandable-fab", category: "navigation", title: "Expandable FAB Menu",
        html: `
<div class="c-fab-wrapper">
    <div class="c-fab-menu">
        <button class="fab-item"><i class="ph ph-pencil-simple"></i></button>
        <button class="fab-item"><i class="ph ph-trash"></i></button>
    </div>
    <button class="c-fab-main"><i class="ph ph-plus"></i></button>
</div>`,
        css: `
.c-fab-wrapper { 
    position: relative; display: flex; flex-direction: column; 
    align-items: center; gap: 16px; 
}
.c-fab-main { 
    width: 56px; height: 56px; border-radius: 50%; 
    background: #fff; color: #000; border: none; 
    font-size: 24px; cursor: pointer; display: flex; 
    align-items: center; justify-content: center; z-index: 2; 
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
}
.c-fab-menu { 
    display: flex; flex-direction: column; gap: 12px; 
    position: absolute; bottom: 100%; margin-bottom: 16px; 
    opacity: 0; pointer-events: none; transform: translateY(20px); 
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
}
.fab-item { 
    width: 48px; height: 48px; border-radius: 50%; 
    background: #222; border: 1px solid rgba(255,255,255,0.1); 
    color: #fff; cursor: pointer; font-size: 20px; transition: background 0.2s; 
}
.fab-item:hover { background: #333; }
.c-fab-wrapper:hover .c-fab-main { transform: rotate(45deg); }
.c-fab-wrapper:hover .c-fab-menu { opacity: 1; pointer-events: auto; transform: translateY(0); }`,
        js: `// Botão flutuante que revela opções extras ao passar o mouse.`
    },
    {
        id: "nav-pill-segment", category: "navigation", title: "Pill Segment Control",
        html: `
<div class="c-pill-nav">
    <button class="pill-btn active">Daily</button>
    <button class="pill-btn">Weekly</button>
    <button class="pill-btn">Monthly</button>
</div>`,
        css: `
.c-pill-nav { 
    display: inline-flex; background: rgba(255,255,255,0.05); 
    padding: 6px; border-radius: 99px; 
    border: 1px solid rgba(255,255,255,0.05); 
}
.pill-btn { 
    background: transparent; color: #888; border: none; 
    padding: 10px 20px; border-radius: 99px; font-size: 14px; 
    font-weight: 500; cursor: pointer; transition: all 0.3s ease; 
}
.pill-btn:hover { color: #fff; }
.pill-btn.active { 
    background: #fff; color: #000; 
    box-shadow: 0 4px 12px rgba(255,255,255,0.2); 
}`,
        js: `
document.querySelectorAll('.c-pill-nav').forEach(nav => {
    const btns = nav.querySelectorAll('.pill-btn');
    btns.forEach(btn => {
        btn.onclick = function() {
            btns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        };
    });
});`
    },
    {
        id: "nav-dynamic-links", category: "navigation", title: "Diagonal Arrow Links",
        html: `
<nav class="c-motion-nav">
    <a href="#" class="motion-link">
        <span>Work</span>
        <i class="ph ph-arrow-up-right"></i>
    </a>
    <a href="#" class="motion-link">
        <span>About</span>
        <i class="ph ph-arrow-up-right"></i>
    </a>
</nav>`,
        css: `
.c-motion-nav { 
    display: flex; flex-direction: column; 
    gap: 8px; width: 240px;
}
.motion-link { 
    display: flex; justify-content: space-between; align-items: center; 
    text-decoration: none; color: #888; font-size: 20px; 
    font-weight: 500; padding: 12px 16px; border-radius: 12px; 
    transition: all 0.3s ease; border-bottom: 1px solid rgba(255,255,255,0.05); 
}
.motion-link i { 
    font-size: 18px; opacity: 0; 
    transform: translate(-10px, 10px); 
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
}
.motion-link:hover { 
    color: #fff; padding-left: 24px; 
    background: rgba(255,255,255,0.02); 
}
.motion-link:hover i { opacity: 1; transform: translate(0, 0); }`,
        js: `// Link que revela seta subindo em diagonal. Muito usado em portfólios.`
    },
    {
        id: "nav-blur-dropdown", category: "navigation", title: "Glass Dropdown",
        html: `
<div class="c-dropdown-wrap">
    <button class="drop-trigger">Menu <i class="ph ph-caret-down"></i></button>
    <div class="drop-menu">
        <a href="#"><i class="ph ph-user"></i> Profile</a>
        <a href="#"><i class="ph ph-gear"></i> Settings</a>
    </div>
</div>`,
        css: `
.c-dropdown-wrap { position: relative; display: inline-block; }
.drop-trigger { 
    background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.05); 
    padding: 10px 20px; border-radius: 12px; color: #fff; font-size: 15px; 
    cursor: pointer; display: flex; align-items: center; gap: 8px; 
}
.drop-menu { 
    position: absolute; top: 100%; left: 0; margin-top: 8px; 
    background: rgba(30, 30, 30, 0.6); backdrop-filter: blur(24px); 
    border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; 
    width: 180px; padding: 8px; display: flex; flex-direction: column; 
    opacity: 0; transform: translateY(-10px) scale(0.95); 
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); pointer-events: none; 
}
.c-dropdown-wrap:hover .drop-menu { 
    opacity: 1; pointer-events: auto; transform: translateY(0) scale(1); 
}
.drop-menu a { 
    text-decoration: none; color: #ddd; padding: 10px 12px; 
    border-radius: 8px; font-size: 14px; display: flex; gap: 12px; 
    transition: background 0.2s; 
}
.drop-menu a:hover { background: rgba(255,255,255,0.1); color: #fff;}`,
        js: `// Menu suspenso flutuante transparente estilo macOS.`
    },
    {
        id: "nav-floating-dock", category: "navigation", title: "Mobile Floating Bar",
        html: `
<div class="c-mobile-dock">
    <button><i class="ph ph-house"></i></button>
    <button class="active"><i class="ph ph-magnifying-glass"></i></button>
    <button><i class="ph ph-bell"></i></button>
    <button><i class="ph ph-user"></i></button>
</div>`,
        css: `
.c-mobile-dock { 
    display: flex; gap: 24px; 
    background: rgba(10,10,10,0.8); backdrop-filter: blur(20px); 
    padding: 16px 32px; border-radius: 99px; 
    border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 20px 40px rgba(0,0,0,0.8); 
}
.c-mobile-dock button { 
    background: transparent; border: none; color: #666; 
    font-size: 24px; cursor: pointer; transition: all 0.3s; position: relative; 
}
.c-mobile-dock button:hover, .c-mobile-dock button.active { color: #fff; transform: translateY(-4px); }
.c-mobile-dock button.active::after { 
    content: ''; position: absolute; bottom: -8px; left: 50%; 
    transform: translateX(-50%); width: 4px; height: 4px; 
    background: #fff; border-radius: 50%; 
}`,
        js: `
document.querySelectorAll('.c-mobile-dock').forEach(dock => {
    const btns = dock.querySelectorAll('button');
    btns.forEach(btn => {
        btn.onclick = function() {
            btns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        };
    });
});`
    },
    {
        id: "nav-underline-slide", category: "navigation", title: "Magic Underline",
        html: `
<nav class="c-underline-nav">
    <a href="#">Design</a>
    <a href="#">Development</a>
    <a href="#">Motion</a>
</nav>`,
        css: `
.c-underline-nav { display: flex; gap: 32px; }
.c-underline-nav a { 
    text-decoration: none; color: #888; font-size: 16px; 
    font-weight: 500; position: relative; padding-bottom: 8px; transition: color 0.3s; 
}
.c-underline-nav a::after { 
    content: ''; position: absolute; bottom: 0; left: 0; 
    width: 100%; height: 2px; background: #fff; 
    transform: scaleX(0); transform-origin: right; 
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); 
}
.c-underline-nav a:hover { color: #fff; }
.c-underline-nav a:hover::after { transform: scaleX(1); transform-origin: left; }`,
        js: `// A linha cresce da esquerda pra direita e some da esquerda pra direita.`
    },
    {
        id: "nav-sidebar-menu", category: "navigation", title: "Sidebar Slide Items",
        html: `
<ul class="c-side-menu">
    <li><i class="ph ph-squares-four"></i> Dashboard</li>
    <li><i class="ph ph-users"></i> Team</li>
    <li><i class="ph ph-folder"></i> Projects</li>
</ul>`,
        css: `
.c-side-menu { 
    list-style: none; display: flex; flex-direction: column; gap: 8px; width: 200px; 
}
.c-side-menu li { 
    display: flex; align-items: center; gap: 12px; padding: 12px 16px; 
    color: #888; border-radius: 12px; cursor: pointer; 
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); font-weight: 500; 
}
.c-side-menu li i { font-size: 20px; transition: transform 0.3s; }
.c-side-menu li:hover { background: rgba(255,255,255,0.05); color: #fff; padding-left: 24px; }
.c-side-menu li:hover i { transform: scale(1.2); color: #fff; }`,
        js: `// Menu lateral que empurra o texto para a direita ao passar o mouse.`
    },
    {
        id: "nav-pagination", category: "navigation", title: "Glass Pagination",
        html: `
<div class="c-pagination">
    <button><i class="ph ph-caret-left"></i></button>
    <span>1 of 12</span>
    <button><i class="ph ph-caret-right"></i></button>
</div>`,
        css: `
.c-pagination { 
    display: inline-flex; align-items: center; gap: 16px; 
    background: rgba(20,20,20,0.6); padding: 8px 16px; 
    border-radius: 99px; border: 1px solid rgba(255,255,255,0.05); 
}
.c-pagination button { 
    width: 36px; height: 36px; border-radius: 50%; 
    background: rgba(255,255,255,0.05); border: none; color: #fff; 
    display: flex; align-items: center; justify-content: center; 
    cursor: pointer; transition: background 0.2s; 
}
.c-pagination button:hover { background: rgba(255,255,255,0.15); }
.c-pagination span { color: #888; font-size: 14px; font-weight: 500; }`,
        js: `// Navegação entre páginas simplificada e elegante.`
    },
    {
        id: "nav-breadcrumb", category: "navigation", title: "Glow Breadcrumbs",
        html: `
<div class="c-breadcrumb">
    <a href="#">Home</a>
    <i class="ph ph-caret-right"></i>
    <a href="#">Products</a>
    <i class="ph ph-caret-right"></i>
    <span>MacBook Pro</span>
</div>`,
        css: `
.c-breadcrumb { display: flex; align-items: center; gap: 12px; font-size: 14px; }
.c-breadcrumb a { text-decoration: none; color: #666; transition: all 0.2s; }
.c-breadcrumb a:hover { color: #fff; text-shadow: 0 0 10px rgba(255,255,255,0.5); }
.c-breadcrumb i { color: #444; font-size: 12px; }
.c-breadcrumb span { color: #fff; font-weight: 500; }`,
        js: `// Trilhas de navegação com texto que brilha suavemente ao interagir.`
    },
    {
        id: "nav-action-bar", category: "navigation", title: "Selection Action Bar",
        html: `
<div class="c-action-bar">
    <span>3 Selected</span>
    <div class="actions">
        <button>Move</button>
        <button class="danger">Delete</button>
    </div>
</div>`,
        css: `
.c-action-bar { 
    background: #fff; color: #000; padding: 12px 24px; 
    border-radius: 16px; display: inline-flex; align-items: center; 
    gap: 32px; box-shadow: 0 20px 40px rgba(0,0,0,0.4); 
    font-weight: 500; font-size: 14px; 
}
.actions { 
    display: flex; gap: 16px; border-left: 1px solid rgba(0,0,0,0.1); padding-left: 16px; 
}
.actions button { 
    background: transparent; border: none; font-weight: 600; 
    font-size: 14px; cursor: pointer; transition: opacity 0.2s; 
}
.actions button:hover { opacity: 0.6; }
.actions button.danger { color: #ef4444; }`,
        js: `// Barra flutuante clara que contrasta brutalmente com o fundo escuro (estilo Vercel).`
    },
    // ==========================================
    // 🚀 CATEGORIA: TEMPLATES (Landing Pages)
    // ==========================================
    {
        id: "tpl-ai-saas", category: "templates", title: "AI SaaS Hero + Bento",
        html: `
<div class="t-ai-saas">
    <nav class="t-nav">
        <div class="logo">Nexus AI</div>
        <button class="t-btn-primary">Get Started</button>
    </nav>
    <main class="t-hero">
        <div class="t-badge">✨ Now in Public Beta</div>
        <h1 class="t-title">Intelligence at<br>the speed of thought.</h1>
        <p class="t-subtitle">Build, deploy, and scale AI models with zero configuration. The infrastructure of tomorrow, available today.</p>
        
        <div class="t-bento-grid">
            <div class="t-bento-card span-2">
                <i class="ph ph-cpu"></i>
                <h3>Neural Engine</h3>
            </div>
            <div class="t-bento-card">
                <i class="ph ph-lightning"></i>
                <h3>Real-time</h3>
            </div>
        </div>
    </main>
</div>`,
        css: `
.t-ai-saas { 
    width: 100%; height: 100%; 
    background: radial-gradient(ellipse at top, rgba(var(--primary-rgb), 0.15), transparent 70%);
    padding: 24px; display: flex; flex-direction: column; gap: 40px;
    overflow-y: auto; overflow-x: hidden;
}
.t-ai-saas::-webkit-scrollbar { display: none; }
.t-nav { display: flex; justify-content: space-between; align-items: center; }
.t-nav .logo { font-weight: 600; font-size: 18px; color: #fff; }
.t-btn-primary { 
    background: #fff; color: #000; border: none; padding: 8px 16px; 
    border-radius: 99px; font-weight: 600; cursor: pointer; transition: transform 0.2s;
}
.t-btn-primary:hover { transform: scale(1.05); }
.t-hero { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 24px; }
.t-badge { 
    background: rgba(var(--primary-rgb), 0.1); color: var(--primary);
    padding: 6px 16px; border-radius: 99px; font-size: 13px; font-weight: 500;
    border: 1px solid rgba(var(--primary-rgb), 0.3);
}
.t-title { font-size: 3rem; line-height: 1.1; color: #fff; letter-spacing: -0.04em; }
.t-subtitle { color: #888; max-width: 400px; font-size: 15px; line-height: 1.5; }
.t-bento-grid { 
    display: grid; grid-template-columns: 1fr 1fr; gap: 16px; width: 100%; max-width: 600px; margin-top: 20px;
}
.t-bento-card {
    background: rgba(20,20,20,0.6); border: 1px solid rgba(255,255,255,0.05);
    padding: 32px; border-radius: 24px; text-align: left;
    transition: transform 0.3s, border-color 0.3s; cursor: pointer;
}
.t-bento-card:hover { transform: translateY(-5px); border-color: rgba(var(--primary-rgb), 0.4); }
.t-bento-card.span-2 { grid-column: span 2; }
.t-bento-card i { font-size: 32px; color: var(--primary); margin-bottom: 16px; }
.t-bento-card h3 { color: #fff; font-size: 20px; }`,
        js: `// Estrutura de Landing Page com Bento Grid e tipografia Apple.`
    },
    {
        id: "tpl-stealth-waitlist", category: "templates", title: "Stealth Startup Waitlist",
        html: `
<div class="t-stealth">
    <div class="t-orb"></div>
    <div class="t-content">
        <i class="ph ph-planet t-icon"></i>
        <h1>Something is coming.</h1>
        <p>Join the inner circle. Limited spots available.</p>
        <div class="t-input-group">
            <input type="email" placeholder="Enter your email" class="t-input">
            <button class="t-submit">Join <i class="ph ph-arrow-right"></i></button>
        </div>
    </div>
</div>`,
        css: `
.t-stealth {
    width: 100%; height: 100%; position: relative;
    display: flex; align-items: center; justify-content: center;
    background: #000; overflow: hidden;
}
.t-orb {
    position: absolute; top: 50%; left: 50%; width: 300px; height: 300px;
    background: radial-gradient(circle, rgba(var(--primary-rgb), 0.4) 0%, transparent 60%);
    transform: translate(-50%, -50%); filter: blur(40px);
    animation: pulse-orb 4s alternate infinite;
}
@keyframes pulse-orb { 0% { opacity: 0.5; transform: translate(-50%, -50%) scale(0.8); } 100% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); } }
.t-content {
    position: relative; z-index: 2; text-align: center;
    background: rgba(10,10,10,0.4); backdrop-filter: blur(20px);
    padding: 48px; border-radius: 32px; border: 1px solid rgba(255,255,255,0.05);
}
.t-icon { font-size: 48px; color: var(--primary); margin-bottom: 24px; }
.t-content h1 { color: #fff; font-size: 2.5rem; margin-bottom: 12px; letter-spacing: -0.05em; }
.t-content p { color: #666; margin-bottom: 32px; }
.t-input-group {
    display: flex; gap: 8px; background: rgba(255,255,255,0.03);
    padding: 8px; border-radius: 99px; border: 1px solid rgba(255,255,255,0.1);
}
.t-input {
    background: transparent; border: none; color: #fff;
    padding: 12px 24px; outline: none; width: 250px; font-size: 15px;
}
.t-input::placeholder { color: #444; }
.t-submit {
    background: #fff; color: #000; border: none; padding: 0 24px;
    border-radius: 99px; font-weight: 600; cursor: pointer;
    display: flex; align-items: center; gap: 8px; transition: 0.3s;
}
.t-submit:hover { background: var(--primary); color: #000; }`,
        js: `// Estilo minimalista extremo usado por startups em modo "Stealth".`
    },
    {
        id: "tpl-dev-api", category: "templates", title: "Developer Console / API",
        html: `
<div class="t-dev">
    <div class="t-dev-header">
        <h1>Ship faster.</h1>
        <p>The universal API for modern money movement.</p>
    </div>
    <div class="t-mac-window">
        <div class="t-mac-head">
            <div class="dot red"></div><div class="dot yellow"></div><div class="dot green"></div>
        </div>
        <div class="t-mac-body">
            <span class="cmd">curl</span> -X POST https://api.nexus.com/v1/payments \\ <br>
            &nbsp;&nbsp;-H <span class="str">"Authorization: Bearer sk_test_123"</span> \\ <br>
            &nbsp;&nbsp;-d <span class="str">'{"amount": 5000, "currency": "usd"}'</span>
        </div>
    </div>
</div>`,
        css: `
.t-dev {
    width: 100%; height: 100%; padding: 40px; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 40px;
    background: #0a0a0a; background-image: radial-gradient(#222 1px, transparent 1px);
    background-size: 20px 20px;
}
.t-dev-header { text-align: center; }
.t-dev-header h1 { color: #fff; font-size: 3rem; margin-bottom: 12px; font-weight: 600; }
.t-dev-header p { color: #888; font-size: 18px; }
.t-mac-window {
    width: 100%; max-width: 500px; background: #111;
    border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);
    box-shadow: 0 30px 60px rgba(0,0,0,0.8), 0 0 40px rgba(var(--primary-rgb), 0.1);
    overflow: hidden;
}
.t-mac-head {
    display: flex; gap: 8px; padding: 16px; background: #1a1a1a;
    border-bottom: 1px solid rgba(255,255,255,0.05);
}
.t-mac-head .dot { width: 12px; height: 12px; border-radius: 50%; }
.dot.red { background: #ff5f56; } .dot.yellow { background: #ffbd2e; } .dot.green { background: #27c93f; }
.t-mac-body {
    padding: 24px; font-family: 'Courier New', monospace;
    color: #ccc; font-size: 14px; line-height: 1.8;
}
.t-mac-body .cmd { color: var(--primary); font-weight: bold; }
.t-mac-body .str { color: #4ade80; }`,
        js: `// Template focado em código e desenvolvedores (Estilo Stripe/Resend).`
    },
    {
        id: "tpl-spatial-portfolio", category: "templates", title: "Spatial OS Portfolio",
        html: `
<div class="t-spatial">
    <nav class="t-glass-nav">
        <span>Work</span><span>About</span><span>Contact</span>
    </nav>
    <div class="t-spatial-grid">
        <div class="t-s-card heavy-blur">
            <h2>Design</h2>
            <div class="t-mock-img"></div>
        </div>
        <div class="t-s-card medium-blur">
            <h2>Code</h2>
            <div class="t-mock-img" style="background:#222;"></div>
        </div>
    </div>
</div>`,
        css: `
.t-spatial {
    width: 100%; height: 100%; padding: 40px; display: flex; flex-direction: column;
    align-items: center; gap: 40px;
    background: url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop') center/cover;
}
.t-glass-nav {
    display: flex; gap: 24px; background: rgba(255,255,255,0.1);
    backdrop-filter: blur(40px); -webkit-backdrop-filter: blur(40px);
    padding: 16px 32px; border-radius: 99px;
    border: 1px solid rgba(255,255,255,0.2); box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}
.t-glass-nav span { color: #fff; font-weight: 500; cursor: pointer; }
.t-spatial-grid {
    display: flex; gap: 24px; width: 100%; max-width: 800px;
}
.t-s-card {
    flex: 1; border-radius: 32px; padding: 32px; display: flex; flex-direction: column; gap: 24px;
    border: 1px solid rgba(255,255,255,0.2); box-shadow: 0 30px 60px rgba(0,0,0,0.5);
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); cursor: pointer;
}
.t-s-card:hover { transform: scale(1.05) translateY(-10px); }
.heavy-blur { background: rgba(20,20,20,0.5); backdrop-filter: blur(60px); }
.medium-blur { background: rgba(255,255,255,0.1); backdrop-filter: blur(30px); }
.t-s-card h2 { color: #fff; }
.t-mock-img { width: 100%; height: 150px; background: rgba(255,255,255,0.1); border-radius: 16px; }`,
        js: `// Uso extremo de Backdrop Filter Blur sobre uma imagem abstrata simulando o Apple VisionOS.`
    },
    {
        id: "tpl-crypto-dash", category: "templates", title: "Crypto Finance Teaser",
        html: `
<div class="t-crypto">
    <div class="t-c-header">
        <h1>Trade the future.</h1>
        <button class="t-c-btn">Connect Wallet</button>
    </div>
    <div class="t-c-dashboard">
        <div class="t-asset">
            <div><span class="t-sym">ETH</span><span class="t-name">Ethereum</span></div>
            <div class="t-price">$3,420.50</div>
            <div class="t-chart"></div>
        </div>
        <div class="t-asset">
            <div><span class="t-sym" style="color:var(--primary)">SOL</span><span class="t-name">Solana</span></div>
            <div class="t-price">$142.80</div>
            <div class="t-chart" style="background: linear-gradient(90deg, transparent, var(--primary));"></div>
        </div>
    </div>
</div>`,
        css: `
.t-crypto {
    width: 100%; height: 100%; padding: 40px; display: flex; flex-direction: column;
    gap: 40px; background: #050505; align-items: center; justify-content: center;
}
.t-c-header { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 24px; }
.t-c-header h1 { color: #fff; font-size: 3rem; text-shadow: 0 0 20px rgba(var(--primary-rgb), 0.3); }
.t-c-btn {
    background: var(--primary); color: #000; font-weight: 600; padding: 16px 32px;
    border-radius: 12px; border: none; cursor: pointer; box-shadow: 0 0 20px rgba(var(--primary-rgb), 0.4);
    transition: 0.3s;
}
.t-c-btn:hover { transform: translateY(-4px); box-shadow: 0 10px 30px rgba(var(--primary-rgb), 0.6); }
.t-c-dashboard {
    background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05);
    padding: 24px; border-radius: 24px; width: 100%; max-width: 500px;
    display: flex; flex-direction: column; gap: 16px;
}
.t-asset {
    display: flex; justify-content: space-between; align-items: center;
    padding: 16px; background: #0a0a0a; border-radius: 16px; border: 1px solid rgba(255,255,255,0.05);
    position: relative; overflow: hidden; cursor: pointer; transition: 0.3s;
}
.t-asset:hover { border-color: rgba(var(--primary-rgb), 0.4); background: #111; }
.t-sym { color: #fff; font-weight: bold; font-size: 18px; margin-right: 8px; }
.t-name { color: #666; font-size: 14px; }
.t-price { color: #fff; font-weight: 500; font-size: 18px; z-index: 2; }
.t-chart {
    position: absolute; bottom: 0; left: 0; width: 100%; height: 40%;
    background: linear-gradient(90deg, transparent, rgba(74, 222, 128, 0.5));
    opacity: 0.2; z-index: 1; border-top: 1px solid rgba(255,255,255,0.1);
}`,
        js: `// Dashboard estilo FinTech/Web3 com sombras de neon e gráficos simplificados no fundo dos cards.`
    }
];