document.addEventListener("DOMContentLoaded", function () {

    // ========================================
    // 1. MENU
    // ========================================

    const menuToggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");

    if (menuToggle && menu) {

        menuToggle.addEventListener("click", function () {

            const abierto = menu.classList.toggle("abierto");

            menuToggle.setAttribute("aria-expanded", String(abierto));
            menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");

        });
    }


    // ========================================
    // 2. CARRUSEL
    // ========================================

    const carrusel = document.querySelector("#carruselPortada");

    if (!carrusel) return;

    const contador = document.querySelector("#slideActual");
    const carpeta = carrusel.querySelector(".animacion_fotos");

    const slides = Array.from(
        carrusel.querySelectorAll(".carousel-item")
    );

    const indicadores = Array.from(
        carrusel.querySelectorAll(".carousel-indicators button")
    );

    if (slides.length === 0) return;

    const movimientoReducido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let actual = slides.findIndex(function (slide) {
        return slide.classList.contains("active");
    });

    if (actual < 0) actual = 0;

    let intervalo = null;
    let animandoCarpeta = false;
    let bootstrapCarrusel = null;


    // ========================================
    // 3. ACTUALIZAR CONTADOR
    // ========================================

    function actualizarContador(indice) {

        if (contador) {
            contador.textContent = String(indice + 1).padStart(2, "0");
        }

    }


    // ========================================
    // 4. MOSTRAR / OCULTAR CARPETA
    // ========================================

    function mostrarCarpeta(visible) {

        if (!carpeta) return;

        carpeta.classList.toggle("oculta", !visible);

        // Aseguramos que desaparezca visualmente.
        carpeta.style.opacity = visible ? "1" : "0";
        carpeta.style.visibility = visible ? "visible" : "hidden";
        carpeta.style.pointerEvents = visible ? "auto" : "none";

        // Impedimos pulsarla cuando esta oculta.
        carpeta.disabled = !visible;
        carpeta.setAttribute("aria-hidden", String(!visible));

        if (!visible) {
            carpeta.classList.remove("pasando");
        }

    }


    // ========================================
    // 5. MOVIMIENTO DE LA CARPETA
    // ========================================

    if (carpeta) {

        carpeta.addEventListener("pointermove", function (evento) {

            if (carpeta.disabled) return;

            if (evento.pointerType === "touch") return;

            if (movimientoReducido.matches) return;

            const rect = carpeta.getBoundingClientRect();

            const x = ((evento.clientX - rect.left) / rect.width - 0.5) * 2;
            const y = ((evento.clientY - rect.top) / rect.height - 0.5) * 2;

            carpeta.style.setProperty("--mx", `${x * 9}px`);
            carpeta.style.setProperty("--my", `${y * 7}px`);

            carpeta.style.setProperty("--rx", `${-y * 4}deg`);
            carpeta.style.setProperty("--ry", `${x * 4}deg`);

            carpeta.style.setProperty("--mx-back", `${-x * 5}px`);
            carpeta.style.setProperty("--my-back", `${-y * 4}px`);

        });


        carpeta.addEventListener("pointerleave", function () {

            const propiedades = [
                "--mx",
                "--my",
                "--rx",
                "--ry",
                "--mx-back",
                "--my-back"
            ];

            propiedades.forEach(function (propiedad) {
                carpeta.style.removeProperty(propiedad);
            });

        });

    }


    // ========================================
    // 6. CARRUSEL CON BOOTSTRAP
    // ========================================

    if (window.bootstrap && window.bootstrap.Carousel) {

        // Se ejecuta cuando empieza el cambio.
        carrusel.addEventListener("slide.bs.carousel", function (evento) {

            if (evento.to !== 0) {
                mostrarCarpeta(false);
            }

        });


        // Se ejecuta cuando termina el cambio.
        carrusel.addEventListener("slid.bs.carousel", function (evento) {

            actual = evento.to;

            actualizarContador(actual);

            // Solo visible en la primera diapositiva.
            mostrarCarpeta(actual === 0);

        });


        bootstrapCarrusel = window.bootstrap.Carousel.getOrCreateInstance(
            carrusel
        );

    }


    // ========================================
    // 7. CARRUSEL SIN BOOTSTRAP
    // ========================================

    function mostrarSlide(indice) {

        actual = (indice + slides.length) % slides.length;

        slides.forEach(function (slide, i) {

            slide.classList.toggle("active", i === actual);

            slide.setAttribute(
                "aria-hidden",
                String(i !== actual)
            );

        });


        indicadores.forEach(function (indicador, i) {

            indicador.classList.toggle("active", i === actual);

            indicador.setAttribute(
                "aria-current",
                i === actual ? "true" : "false"
            );

        });


        actualizarContador(actual);

        mostrarCarpeta(actual === 0);

    }


    function iniciarCarrusel() {

        clearInterval(intervalo);

        if (!movimientoReducido.matches) {

            intervalo = setInterval(function () {
                mostrarSlide(actual + 1);
            }, 6500);

        }

    }


    if (!bootstrapCarrusel) {

        // INDICADORES
        indicadores.forEach(function (indicador, i) {

            indicador.addEventListener("click", function () {

                mostrarSlide(i);
                iniciarCarrusel();

            });

        });


        // FLECHA ANTERIOR
        const anterior = carrusel.querySelector(".carousel-control-prev");

        if (anterior) {

            anterior.addEventListener("click", function () {

                mostrarSlide(actual - 1);
                iniciarCarrusel();

            });

        }


        // FLECHA SIGUIENTE
        const siguiente = carrusel.querySelector(".carousel-control-next");

        if (siguiente) {

            siguiente.addEventListener("click", function () {

                mostrarSlide(actual + 1);
                iniciarCarrusel();

            });

        }


        // PAUSAR CUANDO EL RATON ESTA ENCIMA
        carrusel.addEventListener("mouseenter", function () {

            clearInterval(intervalo);

        });

        carrusel.addEventListener("mouseleave", function () {

            iniciarCarrusel();

        });


        mostrarSlide(actual);
        iniciarCarrusel();

    }


    // ========================================
    // 8. PULSAR LA CARPETA
    // ========================================

    if (carpeta) {

        carpeta.addEventListener("click", function (evento) {

            // Evita que Bootstrap cambie de diapositiva
            // antes de terminar la animacion.
            evento.preventDefault();
            evento.stopPropagation();

            if (carpeta.disabled) return;
            if (animandoCarpeta) return;
            if (actual !== 0) return;

            animandoCarpeta = true;

            carpeta.classList.remove("pasando");

            // Reinicia la animacion CSS.
            void carpeta.offsetWidth;

            carpeta.classList.add("pasando");


            function terminarAnimacion() {

                animandoCarpeta = false;

                carpeta.classList.remove("pasando");

                // Evita avanzar si el carrusel ya
                // ha cambiado automaticamente.
                if (carpeta.disabled) return;
                if (actual !== 0) return;

                if (bootstrapCarrusel) {

                    bootstrapCarrusel.next();

                } else {

                    mostrarSlide(actual + 1);
                    iniciarCarrusel();

                }

            }


            if (movimientoReducido.matches) {

                terminarAnimacion();

            } else {

                setTimeout(terminarAnimacion, 460);

            }

        });

    }


    // ========================================
    // 9. ESTADO INICIAL
    // ========================================

    actualizarContador(actual);
    mostrarCarpeta(actual === 0);

});
