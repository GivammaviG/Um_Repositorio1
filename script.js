// Configurações de Estado Globais
let currentFontSize = 16;
const minFontSize = 12;
const maxFontSize = 24;

// 1. Controle de Acessibilidade (Tamanho da Fonte)
const bodyEl = document.documentElement;

document.getElementById('btn-increase-font').addEventListener('click', () => {
    if (currentFontSize < maxFontSize) {
        currentFontSize += 2;
        bodyEl.style.fontSize = `${currentFontSize}px`;
    }
});

document.getElementById('btn-decrease-font').addEventListener('click', () => {
    if (currentFontSize > minFontSize) {
        currentFontSize -= 2;
        bodyEl.style.fontSize = `${currentFontSize}px`;
    }
});

// 2. Controle de Alto Contraste
document.getElementById('btn-contrast').addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
    const icon = document.querySelector('.to-contrast');
    if (document.body.classList.contains('high-contrast')) {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
});

// 3. Renderização Condicional do Carrossel via Array de Objetos
const stylesData = [
    {
        title: "Pergaminho Clássico",
        desc: "Estilo estético clássico inspirado nos mapas de alta fantasia medieval de Senhor dos Anéis.",
        img: "https://images.unsplash.com/photo-1519074069444-1ba4fff16411?auto=format&fit=crop&w=500&q=80"
    },
    {
        title: "Atlas Topográfico",
        desc: "Cores modernas, curvas de nível precisas e representação detalhada de relevo e biomas.",
        img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=500&q=80"
    },
    {
        title: "Modo Escuro / Inkarnate",
        desc: "Design de alto contraste dramático perfeito para campanhas de RPG focadas no Subterrâneo.",
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=80"
    },
    {
        title: "Manuscrito Antigo",
        desc: "Bordas ornamentadas e tipografia gótica realista desenhada por inteligência artificial.",
        img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=500&q=80"
    }
];

const carouselTrack = document.getElementById('carousel-track');
stylesData.forEach(item => {
    const card = document.createElement('div');
    card.className = 'carousel-item';
    card.innerHTML = `
        <img src="${item.img}" alt="${item.title}" loading="lazy">
        <div class="carousel-info">
            <h3>${item.title}</h3>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 8px;">${item.desc}</p>
        </div>
    `;
    carouselTrack.appendChild(card);
});

// Lógica de Navegação do Carrossel
let index = 0;
const prevBtn = document.getElementById('carousel-prev');
const nextBtn = document.getElementById('carousel-next');

function updateCarousel() {
    const itemWidth = document.querySelector('.carousel-item').getBoundingClientRect().width + 24;
    carouselTrack.style.transform = `translateX(${-index * itemWidth}px)`;
}

nextBtn.addEventListener('click', () => {
    const maxIndex = document.querySelectorAll('.carousel-item').length - (window.innerWidth > 968 ? 3 : window.innerWidth > 576 ? 2 : 1);
    if (index < maxIndex) { index++; updateCarousel(); }
});

prevBtn.addEventListener('click', () => {
    if (index > 0) { index--; updateCarousel(); }
});

window.addEventListener('resize', updateCarousel);

// 4. Renderização Condicional do Acordeão (FAQ)
const faqData = [
    {
        question: "Os mapas gerados possuem direitos autorais?",
        answer: "Não. Todos os mapas gerados na plataforma pertencem inteiramente a você. O uso comercial é 100% liberado para livros, e-books, jogos digitais e tabuleiros."
    },
    {
        question: "Posso editar o mapa após a geração?",
        answer: "Sim! Nossa ferramenta conta com camadas editáveis de texto, ícones de castelos, estradas e modificadores manuais de relevo diretamente no navegador."
    },
    {
        question: "Quais os formatos disponíveis para download?",
        answer: "Usuários da versão gratuita podem exportar em JPEG padrão. Contas Premium exportam em arquivos de alta densidade como PNG transparente e vetores em SVG."
    }
];

const accordionContainer = document.getElementById('faq-accordion');
faqData.forEach((faq, idx) => {
    const faqItem = document.createElement('div');
    faqItem.className = 'accordion-item';
    faqItem.innerHTML = `
        <button class="accordion-header" data-index="${idx}">
            ${faq.question}
            <i class="fa-solid fa-chevron-down"></i>
        </button>
        <div class="accordion-collapse" id="collapse-${idx}">
            <div class="accordion-body">${faq.answer}</div>
        </div>
    `;
    accordionContainer.appendChild(faqItem);
});

// Lógica de Ativação do Acordeão
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', function() {
        const item = this.parentElement;
        const collapse = item.querySelector('.accordion-collapse');
        const isActive = item.classList.contains('active');
        
        // Fecha todos os outros itens
        document.querySelectorAll('.accordion-item').forEach(el => {
            el.classList.remove('active');
            el.querySelector('.accordion-collapse').style.maxHeight = null;
        });

        if (!isActive) {
            item.classList.add('active');
            collapse.style.maxHeight = collapse.scrollHeight + "px";
        }
    });
});