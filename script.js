/* =====================================================
   JAVASCRIPT - SINTECCOMUN
   Manejo de interacciones y funcionalidades
   ===================================================== */

/* 
 * Este código maneja:
 * 1. Toggle del menú móvil (hamburguesa)
 * 2. Envío del formulario de contacto
 * 3. Smooth scroll para los enlaces de navegación
 */

/* Espera a que el HTML esté completamente cargado */
document.addEventListener('DOMContentLoaded', function() {
    
    /* =====================================================
       MENÚ MÓVIL (HAMBURGUESA)
       ===================================================== */
    
    // Obtiene referencias a los elementos del DOM
    // Elemento: botón del menú hamburguesa
    const menuToggle = document.getElementById('menuToggle');
    // Elemento: la lista de navegación
    const navMenu = document.getElementById('navMenu');
    
    // Agrega un "escuchador" al botón del menú
    // Cuando se hace clic, ejecuta una función
    menuToggle.addEventListener('click', function() {
        // toggle() es un método que agrega o quita la clase 'active'
        // Si la clase 'active' existe, la quita; si no existe, la agrega
        navMenu.classList.toggle('active');
    });
    
    // Cierra el menú cuando se hace clic en un enlace de navegación
    // querySelectorAll selecciona TODOS los elementos que coincidan
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Recorre cada enlace del menú
    navLinks.forEach(function(link) {
        // Agrega un "escuchador" a cada enlace
        link.addEventListener('click', function() {
            // Cuando se hace clic, quita la clase 'active' del menú
            navMenu.classList.remove('active');
        });
    });
    
    /* =====================================================
       SMOOTH SCROLL PARA ENLACES DE NAVEGACIÓN
       ===================================================== */
    
    // Selecciona todos los enlaces del navegador (excepto el de proyectos)
    document.querySelectorAll('a[href^="#"]:not(#proyectosLink)').forEach(function(anchor) {
        anchor.addEventListener('click', function(event) {
            // event.preventDefault() evita el comportamiento por defecto
            // (que sería saltar bruscamente a la sección)
            event.preventDefault();
            
            // Cierra el menú móvil si está abierto
            if (navMenu) {
                navMenu.classList.remove('active');
            }
            
            // Obtiene el destino (la sección a la que apunta)
            const target = document.querySelector(this.getAttribute('href'));
            
            // Si existe el destino, desplázate suavemente hacia él
            if (target) {
                // Calcula el offset para el navbar sticky (70px de altura)
                const navbarHeight = 70;
                const targetPosition = target.offsetTop - navbarHeight;
                
                // scrollIntoView() desplaza la página hasta el elemento
                // behavior: 'smooth' hace que sea una animación suave
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    /* =====================================================
       FORMULARIO DE CONTACTO (FORMSPREE)
       ===================================================== */
    
    // Obtiene el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    const submitButton = contactForm.querySelector('.submit-button');
    
    // Agrega un "escuchador" para cuando se envía el formulario
    contactForm.addEventListener('submit', async function(event) {
        // Evita que el formulario se envíe de forma tradicional
        event.preventDefault();
        
        // Obtiene los valores de los campos del formulario
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const mensaje = document.getElementById('mensaje').value;
        
        // Deshabilita el botón y cambia el texto
        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';
        
        try {
            // Crea FormData para enviar a Formspree
            const formData = new FormData();
            formData.append('_subject', `Mensaje de ${nombre} desde SINTECCOMUN`);
            formData.append('nombre', nombre);
            formData.append('email', email);
            formData.append('mensaje', mensaje);
            
            // Envía los datos a Formspree
            const response = await fetch('https://formspree.io/f/mpwodddn', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Muestra mensaje de éxito
                showNotification('¡Mensaje enviado exitosamente!');
                
                // Limpia los campos del formulario después de enviarlo
                contactForm.reset();
            } else {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Error al enviar el formulario');
            }
        } catch (error) {
            console.error('Error:', error);
            showNotification('Error al enviar el mensaje. Por favor intenta de nuevo.');
        } finally {
            // Restaura el botón
            submitButton.disabled = false;
            submitButton.textContent = 'Enviar Mensaje';
        }
    });
    
    /* =====================================================
       EFECTO DE SCROLL PARA EL NAVBAR
       ===================================================== */
    
    // Esta función se ejecuta cada vez que el usuario hace scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        
        // Si el scroll es mayor a 50 píxeles, agrega una clase
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    /* =====================================================
       ANIMACIONES DE ENTRADA AL HACER SCROLL
       ===================================================== */
    
    // Función para verificar si un elemento está visible en la pantalla
    function isElementInViewport(element) {
        // getBoundingClientRect() obtiene la posición del elemento
        const rect = element.getBoundingClientRect();
        
        // Retorna true si el elemento está parcialmente visible
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Función para agregar animación a las tarjetas
    function animateOnScroll() {
        // Selecciona todas las tarjetas (cards)
        const cards = document.querySelectorAll('.plan-card, .service-card, .mission-vision-card, .model-card');
        
        // Recorre cada tarjeta
        cards.forEach(function(card) {
            // Si la tarjeta está visible, agrega la clase 'animated'
            if (isElementInViewport(card)) {
                card.classList.add('animated');
            }
        });
    }
    
    // Ejecuta la animación cuando se hace scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Ejecuta la animación cuando se carga la página
    animateOnScroll();
    
    /* =====================================================
       CONSOLE LOG DE BIENVENIDA
       ===================================================== */
    
    // Muestra un mensaje en la consola cuando la página carga
    console.log('%c Bienvenido a SINTECCOMUN', 'font-size: 20px; font-weight: bold; color: #004AAD;');
    console.log('%c Transformación Empresarial con IA', 'font-size: 14px; color: #6F42C1;');
    
    /* =====================================================
       CARRITO DE COMPRAS
       ===================================================== */
    
    // Inicializar carrito
    let cart = [];
    let appliedDiscount = null;
    const discountCodes = {
        'SINTEC10': 10,
        'IA2024': 15,
        'STARTUP': 20
    };
    
    // Funciones del carrito
    window.addToCart = function(name, price) {
        const item = { name, price, id: Date.now() };
        cart.push(item);
        updateCartUI();
        showNotification('Producto agregado al carrito');
    };
    
    window.removeFromCart = function(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
        showNotification('Producto eliminado del carrito');
    };
    
    function updateCartUI() {
        const cartItems = document.getElementById('cartItems');
        const cartCount = document.getElementById('cartCount');
        
        // Actualizar contador
        cartCount.textContent = cart.length;
        
        // Mostrar/ocultar contador
        if (cart.length > 0) {
            cartCount.style.display = 'flex';
        } else {
            cartCount.style.display = 'none';
        }
        
        // Limpiar items
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="cart-empty">Tu carrito está vacío</p>';
            return;
        }
        
        // Mostrar items
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Eliminar</button>
            `;
            cartItems.appendChild(cartItem);
        });
        
        updateCartTotal();
    }
    
    function updateCartTotal() {
        const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
        const discountAmount = appliedDiscount ? subtotal * (appliedDiscount / 100) : 0;
        const total = subtotal - discountAmount;
        
        document.getElementById('cartSubtotal').textContent = `$${subtotal.toLocaleString()}`;
        document.getElementById('cartTotal').textContent = `$${total.toLocaleString()}`;
        
        if (appliedDiscount) {
            document.getElementById('cartDiscount').textContent = `-$${discountAmount.toLocaleString()}`;
            document.getElementById('discountLine').style.display = 'flex';
        } else {
            document.getElementById('discountLine').style.display = 'none';
        }
    }
    
    window.applyDiscount = function() {
        const code = document.getElementById('discountCode').value.toUpperCase();
        const messageEl = document.getElementById('discountMessage');
        
        if (discountCodes[code]) {
            appliedDiscount = discountCodes[code];
            messageEl.textContent = `¡Descuento del ${appliedDiscount}% aplicado!`;
            messageEl.className = 'discount-message success';
            updateCartTotal();
        } else {
            messageEl.textContent = 'Código de descuento inválido';
            messageEl.className = 'discount-message error';
        }
    };
    
    window.proceedToCheckout = function() {
        if (cart.length === 0) {
            alert('Tu carrito está vacío');
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        const discountAmount = appliedDiscount ? total * (appliedDiscount / 100) : 0;
        const finalTotal = total - discountAmount;
        
        alert(`¡Gracias por tu compra!\n\nTotal: $${finalTotal.toLocaleString()}\n\nNos pondremos en contacto contigo pronto.`);
        
        // Limpiar carrito
        cart = [];
        appliedDiscount = null;
        document.getElementById('discountCode').value = '';
        document.getElementById('discountMessage').textContent = '';
        updateCartUI();
        closeCart();
    };
    
    // Toggle del carrito
    const cartToggle = document.getElementById('cartToggle');
    const cartModal = document.getElementById('cartModal');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    
    window.openCart = function() {
        cartModal.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    window.closeCart = function() {
        cartModal.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    };
    
    cartToggle.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    
    /* =====================================================
       MODAL DE PROYECTOS
       ===================================================== */
    
    const proyectosLink = document.getElementById('proyectosLink');
    const projectsModal = document.getElementById('projectsModal');
    const projectsOverlay = document.getElementById('projectsOverlay');
    const projectsClose = document.getElementById('projectsClose');
    
    window.openProjects = function() {
        projectsModal.classList.add('active');
        projectsOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    
    window.closeProjects = function() {
        projectsModal.classList.remove('active');
        projectsOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    };
    
    if (proyectosLink) {
        proyectosLink.addEventListener('click', function(event) {
            event.preventDefault();
            // Cierra el menú móvil si está abierto
            if (navMenu) {
                navMenu.classList.remove('active');
            }
            openProjects();
        });
    }
    
    if (projectsClose) {
        projectsClose.addEventListener('click', closeProjects);
    }
    
    if (projectsOverlay) {
        projectsOverlay.addEventListener('click', closeProjects);
    }
    
    // Función de notificaciones
    function showNotification(message) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--color-verde-crecimiento);
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        
        // Agregar animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(400px); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(400px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
});


