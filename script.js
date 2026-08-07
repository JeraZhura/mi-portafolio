
const misProyectos = [
    {
        titulo: "Invernadero Automatizado ESP32-S3",
        tech: "Hardware, C++, Servidor Web Local",
        desc: "Prototipo de control para un invernadero con un servidor web alojado directamente en el microcontrolador."
    },
    {
        titulo: "SaaS Gestión de Restaurantes",
        tech: "Flutter, Arquitectura Offline-first",
        desc: "Diseño de plataforma multiplataforma para facturación y comandas con transmisión de datos en red local."
    },
    {
        titulo: "Servidor de Medios (PS3NetSrv)",
        tech: "Linux Bazzite, Gestión de Redes",
        desc: "Configuración y optimización de un servidor local para alojar y transmitir copias de seguridad ISO por red."
    }
];

function renderizarProyectos() {
    const contenedor = document.querySelector('#contenedor-proyectos');
    if (!contenedor) return; 

    misProyectos.forEach(proyecto => {
        const article = document.createElement('article');
        article.className = 'card';
        
        article.innerHTML = `
            <h3>${proyecto.titulo}</h3>
            <span class="card__tech">${proyecto.tech}</span>
            <p>${proyecto.desc}</p>
        `;
        
        contenedor.appendChild(article);
    });
}

function inicializarTema() {
    const btnTheme = document.querySelector('#btn-theme');
    if (!btnTheme) return;

    btnTheme.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.body.removeAttribute('data-theme');
            btnTheme.textContent = '🌙';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            btnTheme.textContent = '☀️';
        }
    });
}

function inicializarFormulario() {
    const form = document.querySelector('#form-contacto');
    const status = document.querySelector('#form-status');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        const nombre = document.querySelector('#nombre').value.trim();
        const email = document.querySelector('#email').value.trim();
        const mensaje = document.querySelector('#mensaje').value.trim();

        if (nombre === '' || email === '' || mensaje === '') {
            status.textContent = 'Por favor, completa todos los campos requeridos.';
            status.style.color = '#e94560'; 
            return;
        }

        status.textContent = `¡Gracias por tu mensaje, ${nombre}! El formulario es válido.`;
        status.style.color = 'var(--color-primary)';
        form.reset(); 
    });
}

function inicializarScroll() {
    document.querySelectorAll('.nav__links a').forEach(enlace => {
        enlace.addEventListener('click', (e) => {
            e.preventDefault();
            const destino = document.querySelector(enlace.getAttribute('href'));
            if (destino) {
                destino.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarProyectos();
    inicializarTema();
    inicializarFormulario();
    inicializarScroll();
});