(() => {
    'use strict';

    const imagenes = [...document.querySelectorAll('.galeria-css')];
    const esMovimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dinero = valor => `S/ ${Number(valor).toLocaleString('es-PE', { maximumFractionDigits: 0 })}`;
    const normalizar = texto => String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();

    /* ======================================================================
       Botón flotante "Volver arriba" en todas las páginas
       ====================================================================== */
    const btnSubir = document.createElement('button');
    btnSubir.type = 'button';
    btnSubir.className = 'volver-arriba';
    btnSubir.setAttribute('aria-label', 'Volver al inicio de la página');
    btnSubir.title = 'Volver arriba';
    btnSubir.textContent = '↑';
    document.body.append(btnSubir);

    const actualizarSubir = () => {
        btnSubir.classList.toggle('visible', window.scrollY > 420);
    };
    window.addEventListener('scroll', actualizarSubir, { passive: true });
    actualizarSubir();
    btnSubir.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: esMovimientoReducido ? 'auto' : 'smooth' });
    });

    /* ======================================================================
       Modal de Galería y Portafolio Visual
       ====================================================================== */
    let ventana = null;
    let origenFoco = null;
    let vista = { fotos: [], indice: 0, titulo: '', descripcion: '', servicio: '', portafolio: false };

    const proyectos = [
        {
            titulo: 'Vivienda residencial', servicio: 'Albañilería y Obra Civil',
            descripcion: 'Fachadas, distribución y soluciones integrales para vivienda moderna.',
            fotos: [
                { src: 'img/img_09.jpeg', alt: 'Vivienda residencial de líneas modernas' },
                { src: 'img/img_10.jpeg', alt: 'Fachada residencial y acabados exteriores' },
                { src: 'img/img_12.jpeg', alt: 'Vista de vivienda contemporánea' },
                { src: 'img/img_08.jpeg', alt: 'Arquitectura residencial con iluminación nocturna' }
            ]
        },
        {
            titulo: 'Diseño de interiores', servicio: 'Diseño de Interiores',
            descripcion: 'Distribución, iluminación LED cálida y ambientes funcionales.',
            fotos: [
                { src: 'img/interiores_ambientes_comodos_y_funcionales.jpg', alt: 'Ambiente interior cómodo y funcional' },
                { src: 'img/img_01.jpeg', alt: 'Muro decorativo con listones de madera e iluminación LED' },
                { src: 'img/img_02.jpeg', alt: 'Centro de entretenimiento contemporáneo a medida' },
                { src: 'img/interiores_distribucion_de_espacios.jpg', alt: 'Distribución de espacios interiores' }
            ]
        },
        {
            titulo: 'Obras y acabados', servicio: 'Pintura y Acabados',
            descripcion: 'Opciones de revestimientos, pintura decorativa, carpintería y porcelanatos.',
            fotos: [
                { src: 'img/pintura_acabados_decorativos.jpg', alt: 'Acabados decorativos en muro principal' },
                { src: 'img/carpinteria_muebles_de_cocina.jpg', alt: 'Mobiliario de cocina instalado a medida' },
                { src: 'img/albanileria_colocacion_de_ceramicos_y_porcelanatos.jpg', alt: 'Revestimiento cerámico y porcelanato' }
            ]
        }
    ];

    function obtenerVentana() {
        if (ventana) return ventana;
        ventana = document.createElement('dialog');
        ventana.className = 'modal-mv';
        ventana.setAttribute('aria-labelledby', 'modal-mv-titulo');
        ventana.innerHTML = `
            <div class="modal-mv-contenido">
                <div class="modal-mv-cabecera">
                    <div><span class="modal-mv-etiqueta">GALERÍA DE IMÁGENES</span><h2 id="modal-mv-titulo"></h2></div>
                    <button type="button" class="modal-mv-cerrar" aria-label="Cerrar ventana">&times;</button>
                </div>
                <p class="modal-mv-descripcion"></p>
                <div class="modal-mv-categorias" role="group" aria-label="Categorías del portafolio" hidden></div>
                <div class="modal-mv-visor">
                    <button type="button" class="modal-mv-navegar modal-mv-anterior" aria-label="Imagen anterior">&#10094;</button>
                    <img class="modal-mv-foto" alt="">
                    <button type="button" class="modal-mv-navegar modal-mv-siguiente" aria-label="Imagen siguiente">&#10095;</button>
                </div>
                <div class="modal-mv-info"><span class="modal-mv-contador" aria-live="polite"></span><span class="modal-mv-pie-foto"></span></div>
                <div class="modal-mv-miniaturas" role="group" aria-label="Seleccionar imagen"></div>
                <div class="modal-mv-final"><small>Imágenes ilustrativas de los servicios y espacios.</small><a class="boton modal-mv-cotizar" href="cotizacion.html#formulario-cotizacion">Solicitar cotización</a></div>
            </div>`;
        document.body.append(ventana);
        ventana.querySelector('.modal-mv-cerrar').addEventListener('click', () => ventana.close());
        ventana.querySelector('.modal-mv-anterior').addEventListener('click', () => desplazar(-1));
        ventana.querySelector('.modal-mv-siguiente').addEventListener('click', () => desplazar(1));
        ventana.addEventListener('click', evento => {
            if (evento.target === ventana) ventana.close();
        });
        ventana.addEventListener('close', () => {
            document.body.classList.remove('modal-abierto');
            if (origenFoco?.isConnected) origenFoco.focus({ preventScroll: true });
        });
        ventana.addEventListener('keydown', evento => {
            if (evento.key === 'ArrowLeft') { evento.preventDefault(); desplazar(-1); }
            if (evento.key === 'ArrowRight') { evento.preventDefault(); desplazar(1); }
        });
        return ventana;
    }

    function presentarFoto() {
        const dialogo = obtenerVentana();
        const foto = vista.fotos[vista.indice];
        dialogo.querySelector('#modal-mv-titulo').textContent = vista.titulo || 'Galería de imágenes';
        dialogo.querySelector('.modal-mv-descripcion').textContent = vista.descripcion;
        const img = dialogo.querySelector('.modal-mv-foto');
        img.src = foto.src;
        img.alt = foto.alt;
        dialogo.querySelector('.modal-mv-contador').textContent = `${vista.indice + 1} de ${vista.fotos.length}`;
        dialogo.querySelector('.modal-mv-pie-foto').textContent = foto.alt;
        dialogo.querySelectorAll('.modal-mv-navegar').forEach(b => b.hidden = vista.fotos.length < 2);
        const miniaturas = dialogo.querySelector('.modal-mv-miniaturas');
        miniaturas.replaceChildren();
        if (vista.fotos.length > 1) vista.fotos.forEach((item, indice) => {
            const boton = document.createElement('button');
            boton.type = 'button';
            boton.className = 'modal-mv-miniatura';
            boton.setAttribute('aria-label', `Mostrar imagen ${indice + 1}`);
            boton.setAttribute('aria-pressed', String(indice === vista.indice));
            const thumb = document.createElement('img');
            thumb.src = item.src;
            thumb.alt = '';
            thumb.loading = 'lazy';
            boton.append(thumb);
            boton.addEventListener('click', () => { vista.indice = indice; presentarFoto(); });
            miniaturas.append(boton);
        });
        const cotizar = dialogo.querySelector('.modal-mv-cotizar');
        cotizar.href = vista.servicio ? `cotizacion.html?servicio=${encodeURIComponent(vista.servicio)}#formulario-cotizacion` : 'cotizacion.html#formulario-cotizacion';
        cotizar.textContent = vista.servicio ? `Cotizar ${vista.servicio}` : 'Solicitar cotización';
    }

    function desplazar(direccion) {
        if (vista.fotos.length < 2) return;
        vista.indice = (vista.indice + direccion + vista.fotos.length) % vista.fotos.length;
        presentarFoto();
    }

    function abrirModal({ fotos, indice = 0, titulo, descripcion = '', servicio = '', portafolio = false }) {
        if (!fotos.length) return;
        const dialogo = obtenerVentana();
        origenFoco = document.activeElement;
        vista = { fotos, indice, titulo, descripcion, servicio, portafolio };
        dialogo.querySelector('.modal-mv-etiqueta').textContent = portafolio ? 'PORTAFOLIO VISUAL' : 'GALERÍA DE IMÁGENES';
        dialogo.querySelector('.modal-mv-categorias').hidden = !portafolio;
        presentarFoto();
        if (!dialogo.open) dialogo.showModal();
        document.body.classList.add('modal-abierto');
        dialogo.querySelector('.modal-mv-cerrar').focus({ preventScroll: true });
    }

    function abrirGaleria(galeria, indice = 0) {
        const tarjeta = galeria.closest('.tarjeta, .ficha-proyecto, figure');
        const titulo = tarjeta?.querySelector('h3, figcaption')?.textContent.trim() ||
            galeria.closest('section')?.querySelector('h2')?.textContent.trim() || 'Detalle de imagen';
        const descripcion = tarjeta?.querySelector('.ficha-proyecto-cuerpo > p:not(.categoria-servicio), :scope > p:not(.categoria-servicio)')?.textContent.trim() || '';
        const fotos = [...galeria.querySelectorAll('img')].map(img => ({ src: img.getAttribute('src'), alt: img.alt || titulo }));
        abrirModal({ fotos, indice, titulo, descripcion, servicio: tarjeta?.dataset.servicio || '' });
    }

    function mostrarProyecto(numero) {
        const dialogo = obtenerVentana();
        const proyecto = proyectos[numero];
        vista = { ...vista, fotos: proyecto.fotos, indice: 0, titulo: proyecto.titulo, descripcion: proyecto.descripcion, servicio: proyecto.servicio, portafolio: true };
        const categorias = dialogo.querySelector('.modal-mv-categorias');
        categorias.replaceChildren();
        proyectos.forEach((item, i) => {
            const boton = document.createElement('button');
            boton.type = 'button';
            boton.className = 'modal-mv-categoria';
            boton.textContent = item.titulo;
            boton.setAttribute('aria-pressed', String(i === numero));
            boton.addEventListener('click', () => mostrarProyecto(i));
            categorias.append(boton);
        });
        presentarFoto();
    }

    document.querySelectorAll('[data-portafolio]').forEach(boton => {
        boton.addEventListener('click', () => {
            abrirModal({ ...proyectos[0], titulo: proyectos[0].titulo, descripcion: proyectos[0].descripcion, fotos: proyectos[0].fotos, portafolio: true });
            mostrarProyecto(0);
        });
    });

    imagenes.forEach(galeria => {
        const fotos = [...galeria.querySelectorAll('img')];
        if (!fotos.length) return;
        galeria.classList.add('js-galeria');
        let actual = 0;
        let temporizador = null;
        let indicador = null;
        const tarjetaInteractiva = galeria.closest('.servicio-card, .ficha-proyecto');

        function mostrar(indice, reiniciar = false) {
            actual = (indice + fotos.length) % fotos.length;
            fotos.forEach((img, i) => {
                const activa = i === actual;
                img.classList.toggle('activa', activa);
                img.tabIndex = activa ? 0 : -1;
                img.setAttribute('role', 'button');
                img.setAttribute('aria-label', `Ampliar: ${img.alt || 'Imagen'}`);
                img.setAttribute('aria-hidden', String(!activa));
            });
            if (indicador) indicador.textContent = `${String(actual + 1).padStart(2, '0')} / ${String(fotos.length).padStart(2, '0')}`;
            if (reiniciar) programar();
        }

        function programar() {
            if (temporizador) clearInterval(temporizador);
            if (fotos.length < 2 || esMovimientoReducido) return;
            temporizador = setInterval(() => {
                if (document.hidden || galeria.matches(':hover') || galeria.contains(document.activeElement) || ventana?.open) return;
                mostrar(actual + 1);
            }, 15000);
        }

        if (tarjetaInteractiva) {
            indicador = document.createElement('span');
            indicador.className = 'galeria-indicador';
            indicador.setAttribute('aria-hidden', 'true');
            galeria.append(indicador);
            if (fotos.length > 1) [-1, 1].forEach(direccion => {
                const boton = document.createElement('button');
                boton.type = 'button';
                boton.className = `galeria-control ${direccion < 0 ? 'galeria-atras' : 'galeria-adelante'}`;
                boton.textContent = direccion < 0 ? '‹' : '›';
                boton.setAttribute('aria-label', direccion < 0 ? 'Imagen anterior' : 'Imagen siguiente');
                boton.addEventListener('click', () => mostrar(actual + direccion, true));
                galeria.append(boton);
            });
            tarjetaInteractiva.querySelector('.ver-detalle-servicio, .ver-detalle-proyecto')?.addEventListener('click', () => abrirGaleria(galeria, actual));
        }
        galeria.addEventListener('click', evento => {
            const img = evento.target.closest('img');
            if (img && img.classList.contains('activa')) abrirGaleria(galeria, actual);
        });
        galeria.addEventListener('keydown', evento => {
            if (evento.target.matches('img.activa') && (evento.key === 'Enter' || evento.key === ' ')) {
                evento.preventDefault();
                abrirGaleria(galeria, actual);
            }
        });
        mostrar(0);
        programar();
    });

    /* ======================================================================
       Filtros de Servicios (servicios.html) y Proyectos (proyectos.html)
       ====================================================================== */
    const filtrosServicios = [...document.querySelectorAll('.filtros-servicios [data-filtro]')];
    if (filtrosServicios.length) {
        const tarjetas = [...document.querySelectorAll('.servicio-card')];
        filtrosServicios.forEach(boton => boton.addEventListener('click', () => {
            const filtro = boton.dataset.filtro;
            filtrosServicios.forEach(elemento => {
                const activo = elemento === boton;
                elemento.classList.toggle('activo', activo);
                elemento.setAttribute('aria-pressed', String(activo));
            });
            let cantidad = 0;
            tarjetas.forEach(tarjeta => {
                const visible = filtro === 'todos' || tarjeta.dataset.grupo === filtro;
                tarjeta.hidden = !visible;
                if (visible) cantidad++;
            });
            const contador = document.getElementById('contador-servicios');
            if (contador) contador.textContent = `${cantidad} ${cantidad === 1 ? 'especialidad disponible' : 'especialidades disponibles'}`;
        }));
    }

    const filtrosProyectos = [...document.querySelectorAll('.filtros-proyectos [data-filtro-proyecto]')];
    if (filtrosProyectos.length) {
        const fichas = [...document.querySelectorAll('.ficha-proyecto')];
        filtrosProyectos.forEach(boton => boton.addEventListener('click', () => {
            const filtro = boton.dataset.filtroProyecto;
            filtrosProyectos.forEach(el => {
                const activo = el === boton;
                el.classList.toggle('activo', activo);
                el.setAttribute('aria-pressed', String(activo));
            });
            let visibles = 0;
            fichas.forEach(ficha => {
                const coincide = filtro === 'todos' || ficha.dataset.categoria === filtro;
                ficha.hidden = !coincide;
                if (coincide) visibles++;
            });
            const contador = document.getElementById('contador-proyectos');
            if (contador) contador.textContent = `${visibles} ${visibles === 1 ? 'proyecto mostrado' : 'proyectos mostrados'}`;
        }));
    }

    /* ======================================================================
       Comparador Visual Interactivo (proyectos.html)
       ====================================================================== */
    const comparador = document.getElementById('comparador-escenario');
    if (comparador) {
        const escenas = {
            obra: {
                antesImg: 'img/albanileria_construccion_desde_cero.jpg',
                despuesImg: 'img/img_09.jpeg',
                antesLabel: 'Obra gruesa',
                despuesLabel: 'Vivienda terminada',
                descripcion: 'Evolución desde la ejecución estructural y levantamiento de muros hasta la entrega de fachada e iluminación arquitectónica.'
            },
            acabados: {
                antesImg: 'img/pintura_empastado.jpg',
                despuesImg: 'img/pintura_acabados_decorativos.jpg',
                antesLabel: 'Empastado base',
                despuesLabel: 'Acabado decorativo',
                descripcion: 'Preparación técnica de muros con empastado fino frente al resultado en revestimiento decorativo e iluminación cálida.'
            },
            interiores: {
                antesImg: 'img/albanileria_nivelacion_de_pisos.jpg',
                despuesImg: 'img/interiores_ambientes_comodos_y_funcionales.jpg',
                antesLabel: 'Nivelación y base',
                despuesLabel: 'Interiorismo completo',
                descripcion: 'Transformación integral desde la nivelación de pisos hasta un dormitorio funcional con carpintería y mobiliario coordinado.'
            }
        };

        const rango = document.getElementById('comparador-rango');
        const imgAntes = document.getElementById('comparador-img-antes');
        const imgDespues = document.getElementById('comparador-img-despues');
        const etqAntes = document.getElementById('comparador-etq-antes');
        const etqDespues = document.getElementById('comparador-etq-despues');
        const desc = document.getElementById('comparador-descripcion');
        const pct = document.getElementById('comparador-porcentaje');

        function actualizarPosicion(valor) {
            const limpio = Math.max(5, Math.min(95, Number(valor)));
            comparador.style.setProperty('--pos', `${limpio}%`);
            if (pct) pct.textContent = `División visual: ${limpio}%`;
        }

        function cargarEscena(clave) {
            const e = escenas[clave];
            if (!e) return;
            imgAntes.src = e.antesImg;
            imgAntes.alt = e.antesLabel;
            imgDespues.src = e.despuesImg;
            imgDespues.alt = e.despuesLabel;
            etqAntes.textContent = e.antesLabel;
            etqDespues.textContent = e.despuesLabel;
            if (desc) desc.textContent = e.descripcion;
            document.querySelectorAll('[data-escena]').forEach(btn => {
                const activo = btn.dataset.escena === clave;
                btn.classList.toggle('activo', activo);
                btn.setAttribute('aria-pressed', String(activo));
            });
            rango.value = '50';
            actualizarPosicion(50);
        }

        rango?.addEventListener('input', () => actualizarPosicion(rango.value));
        document.querySelectorAll('[data-escena]').forEach(btn => {
            btn.addEventListener('click', () => cargarEscena(btn.dataset.escena));
        });
        cargarEscena('obra');
    }

    /* ======================================================================
       Asistente Guiado de Proyecto (index.html)
       ====================================================================== */
    const asistente = document.getElementById('asistente-mv');
    if (asistente) {
        const pasos = [
            {
                clave: 'inmueble',
                titulo: '1. ¿Qué tipo de espacio deseas intervenir?',
                subtitulo: 'Esto nos ayuda a identificar las especialidades y normativa técnica aplicable.',
                opciones: [
                    { valor: 'vivienda', titulo: 'Casa / Vivienda unifamiliar', desc: 'Remodelación, ampliación o acabados en casa.' },
                    { valor: 'departamento', titulo: 'Departamento', desc: 'Adecuación interior respetando horarios y reglamento.' },
                    { valor: 'local', titulo: 'Local comercial / Oficina', desc: 'Espacios funcionales listos para operar.' },
                    { valor: 'terreno', titulo: 'Terreno (Construcción desde cero)', desc: 'Edificación nueva con dirección arquitectónica.' }
                ]
            },
            {
                clave: 'objetivo',
                titulo: '2. ¿Cuál es tu objetivo principal?',
                subtitulo: 'Elige la intervención que mejor describe lo que buscas lograr.',
                opciones: [
                    { valor: 'integral', titulo: 'Remodelación integral', desc: 'Renovar pisos, muros, instalaciones y acabados.' },
                    { valor: 'acabados', titulo: 'Pintura y renovación estética', desc: 'Empastado, pintura, humedad o revestimientos.' },
                    { valor: 'mobiliario', titulo: 'Carpintería y diseño interior', desc: 'Muebles de cocina, clósets, iluminación y decoración.' },
                    { valor: 'obra', titulo: 'Obra civil, ampliación o mantenimiento', desc: 'Levantamiento de muros, techos, vidriería o mejoras.' }
                ]
            },
            {
                clave: 'area',
                titulo: '3. ¿Cuál es el área aproximada a trabajar?',
                subtitulo: 'Si no tienes la medida exacta, elige el rango más cercano.',
                opciones: [
                    { valor: '20', titulo: 'Espacio puntual (hasta 25 m²)', desc: 'Ej. un baño, cocina, dormitorio o hall.' },
                    { valor: '45', titulo: 'Ambiente mediano (25 – 60 m²)', desc: 'Ej. sala-comedor, oficina o 2 ambientes.' },
                    { valor: '90', titulo: 'Área amplia (60 – 120 m²)', desc: 'Ej. departamento completo o primer piso.' },
                    { valor: '150', titulo: 'Proyecto grande (más de 120 m²)', desc: 'Ej. vivienda multifamiliar o local amplio.' }
                ]
            },
            {
                clave: 'acabado',
                titulo: '4. ¿Qué nivel de acabado prefieres?',
                subtitulo: 'Puedes ajustarlo luego en la calculadora de cotización.',
                columnas: 3,
                opciones: [
                    { valor: 'estandar', titulo: 'Estándar', desc: 'Funcional, durable y optimizado en costo.' },
                    { valor: 'intermedio', titulo: 'Intermedio', desc: 'Acabados contemporáneos y excelente balance.' },
                    { valor: 'premium', titulo: 'Premium', desc: 'Materiales de alta gama y detalle arquitectónico.' }
                ]
            }
        ];

        const respuestas = { inmueble: null, objetivo: null, area: null, acabado: null };
        let pasoActual = 0;

        const cuerpo = document.getElementById('asistente-cuerpo');
        const textoPaso = document.getElementById('asistente-paso-texto');
        const textoPct = document.getElementById('asistente-porcentaje');
        const barra = document.getElementById('asistente-barra-relleno');
        const btnAtras = document.getElementById('asistente-atras');
        const btnSiguiente = document.getElementById('asistente-siguiente');
        const controles = document.getElementById('asistente-controles');

        function recomendar() {
            const mapaServicios = {
                integral: ['Albañilería y Obra Civil', 'Pintura y Acabados', 'Electricidad e Iluminación', 'Diseño de Interiores'],
                acabados: ['Pintura y Acabados', 'Diseño de Interiores', 'Obras menores'],
                mobiliario: ['Carpintería', 'Mobiliario personalizado', 'Diseño de Interiores', 'Electricidad e Iluminación'],
                obra: ['Albañilería y Obra Civil', 'Vidriería y Ventanería', 'Mantenimiento']
            };
            const sugeridos = [...(mapaServicios[respuestas.objetivo] || mapaServicios.integral)];
            if (respuestas.inmueble === 'terreno' && !sugeridos.includes('Albañilería y Obra Civil')) {
                sugeridos.unshift('Albañilería y Obra Civil');
            }
            const area = Number(respuestas.area) || 45;
            const tarifasObj = { integral: 230, acabados: 85, mobiliario: 180, obra: 210 };
            const factores = { estandar: 1, intermedio: 1.25, premium: 1.6 };
            const base = area * (tarifasObj[respuestas.objetivo] || 180) * (factores[respuestas.acabado] || 1);
            const minMonto = Math.round((base * 0.85) / 100) * 100;
            const maxMonto = Math.round((base * 1.18) / 100) * 100;
            const semBase = { integral: 4, acabados: 1.5, mobiliario: 2.5, obra: 4.5 }[respuestas.objetivo] || 3;
            const semFactorArea = area <= 25 ? 0.6 : area <= 60 ? 1 : area <= 120 ? 1.5 : 2.2;
            const semMin = Math.max(1, Math.round(semBase * semFactorArea));
            const semMax = semMin + Math.max(1, Math.round(semMin * 0.35));

            const nombresObj = {
                integral: 'Remodelación integral',
                acabados: 'Renovación estética y acabados',
                mobiliario: 'Carpintería y diseño interior',
                obra: 'Obra civil y adecuaciones'
            };
            const nombresAcabado = { estandar: 'Estándar', intermedio: 'Intermedio', premium: 'Premium' };
            const nota = `Resultado del asistente: ${nombresObj[respuestas.objetivo]} (~${area} m², acabado ${nombresAcabado[respuestas.acabado]}).`;
            const urlCotizar = `cotizacion.html?servicios=${encodeURIComponent(sugeridos.join(','))}&area=${encodeURIComponent(area)}&inmueble=${encodeURIComponent(respuestas.inmueble)}&acabado=${encodeURIComponent(respuestas.acabado)}&nota=${encodeURIComponent(nota)}#formulario-cotizacion`;

            return { sugeridos, minMonto, maxMonto, semMin, semMax, urlCotizar, nombreObj: nombresObj[respuestas.objetivo], nombreAcabado: nombresAcabado[respuestas.acabado], area };
        }

        function renderAsistente() {
            cuerpo.replaceChildren();
            if (pasoActual >= pasos.length) {
                const rec = recomendar();
                textoPaso.textContent = 'Recomendación lista';
                textoPct.textContent = '100%';
                barra.style.width = '100%';
                controles.hidden = true;

                const wrap = document.createElement('div');
                wrap.className = 'asistente-resultado';

                const cab = document.createElement('div');
                cab.className = 'asistente-resultado-cabecera';
                const h3 = document.createElement('h3');
                h3.textContent = `Plan sugerido: ${rec.nombreObj}`;
                const p = document.createElement('p');
                p.textContent = `Para un espacio aproximado de ${rec.area} m² con nivel de acabado ${rec.nombreAcabado}, te recomendamos integrar estas especialidades de MV Arquitectura:`;
                cab.append(h3, p);

                const tags = document.createElement('div');
                tags.className = 'asistente-tags';
                rec.sugeridos.forEach(s => {
                    const span = document.createElement('span');
                    span.className = 'tag-servicio';
                    span.textContent = `✓ ${s}`;
                    tags.append(span);
                });

                const metricas = document.createElement('div');
                metricas.className = 'asistente-metricas';
                for (const [etq, val] of [
                    ['Inversión referencial', `${dinero(rec.minMonto)} – ${dinero(rec.maxMonto)}`],
                    ['Plazo estimado', `${rec.semMin} a ${rec.semMax} semanas`],
                    ['Nivel de acabado', rec.nombreAcabado]
                ]) {
                    const m = document.createElement('div');
                    m.className = 'asistente-metrica';
                    const sm = document.createElement('small');
                    sm.textContent = etq;
                    const st = document.createElement('strong');
                    st.textContent = val;
                    m.append(sm, st);
                    metricas.append(m);
                }

                const acciones = document.createElement('div');
                acciones.className = 'asistente-acciones-finales';
                const irCotizar = document.createElement('a');
                irCotizar.className = 'boton';
                irCotizar.href = rec.urlCotizar;
                irCotizar.textContent = 'Ir al cotizador con esta configuración →';
                const irVisita = document.createElement('a');
                irVisita.className = 'boton boton-suave';
                irVisita.href = 'contacto.html#agendar-visita';
                irVisita.textContent = 'Agendar visita técnica';
                const reiniciar = document.createElement('button');
                reiniciar.type = 'button';
                reiniciar.className = 'btn-mini';
                reiniciar.textContent = 'Volver a responder';
                reiniciar.addEventListener('click', () => {
                    pasoActual = 0;
                    Object.keys(respuestas).forEach(k => { respuestas[k] = null; });
                    renderAsistente();
                });
                acciones.append(irCotizar, irVisita, reiniciar);

                wrap.append(cab, tags, metricas, acciones);
                cuerpo.append(wrap);
                return;
            }

            controles.hidden = false;
            const paso = pasos[pasoActual];
            const pct = Math.round(((pasoActual + 1) / pasos.length) * 100);
            textoPaso.textContent = `Paso ${pasoActual + 1} de ${pasos.length}`;
            textoPct.textContent = `${pct}%`;
            barra.style.width = `${pct}%`;

            const bloque = document.createElement('div');
            bloque.className = 'asistente-paso';
            const h3 = document.createElement('h3');
            h3.textContent = paso.titulo;
            const sub = document.createElement('p');
            sub.textContent = paso.subtitulo;
            const grid = document.createElement('div');
            grid.className = `asistente-opciones${paso.columnas === 3 ? ' columnas-3' : ''}`;

            paso.opciones.forEach(op => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'asistente-opcion';
                btn.setAttribute('aria-pressed', String(respuestas[paso.clave] === op.valor));
                const st = document.createElement('strong');
                st.textContent = op.titulo;
                const sm = document.createElement('small');
                sm.textContent = op.desc;
                btn.append(st, sm);
                btn.addEventListener('click', () => {
                    respuestas[paso.clave] = op.valor;
                    pasoActual++;
                    renderAsistente();
                });
                grid.append(btn);
            });

            bloque.append(h3, sub, grid);
            cuerpo.append(bloque);

            btnAtras.hidden = pasoActual === 0;
            btnSiguiente.disabled = !respuestas[paso.clave];
            btnSiguiente.textContent = pasoActual === pasos.length - 1 ? 'Ver recomendación' : 'Siguiente →';
        }

        btnAtras?.addEventListener('click', () => {
            if (pasoActual > 0) {
                pasoActual--;
                renderAsistente();
            }
        });
        btnSiguiente?.addEventListener('click', () => {
            const paso = pasos[pasoActual];
            if (paso && respuestas[paso.clave]) {
                pasoActual++;
                renderAsistente();
            }
        });
        renderAsistente();
    }

    /* ======================================================================
       Preguntas Frecuentes (FAQ) con buscador y filtros (index.html)
       ====================================================================== */
    const faqLista = document.getElementById('faq-lista');
    if (faqLista) {
        const items = [...faqLista.querySelectorAll('.faq-item')];
        const buscador = document.getElementById('faq-buscar');
        const botonesFiltro = [...document.querySelectorAll('[data-faq-cat]')];
        const vacio = document.getElementById('faq-vacio');
        let categoriaActiva = 'todas';

        function filtrarFAQ() {
            const consulta = normalizar(buscador?.value || '');
            let visibles = 0;
            items.forEach(item => {
                const cat = item.dataset.categoria || '';
                const texto = normalizar(item.textContent);
                const coincideCat = categoriaActiva === 'todas' || cat === categoriaActiva;
                const coincideTexto = !consulta || consulta.split(' ').every(p => texto.includes(p));
                const mostrar = coincideCat && coincideTexto;
                item.hidden = !mostrar;
                if (mostrar) visibles++;
            });
            if (vacio) vacio.hidden = visibles > 0;
        }

        buscador?.addEventListener('input', filtrarFAQ);
        botonesFiltro.forEach(btn => {
            btn.addEventListener('click', () => {
                categoriaActiva = btn.dataset.faqCat;
                botonesFiltro.forEach(b => {
                    const activo = b === btn;
                    b.classList.toggle('activo', activo);
                    b.setAttribute('aria-pressed', String(activo));
                });
                filtrarFAQ();
            });
        });
    }

    /* ======================================================================
       Simulador Rápido de Plazos de Obra (proceso.html)
       ====================================================================== */
    const simTipo = document.getElementById('sim-tipo');
    if (simTipo) {
        const simArea = document.getElementById('sim-area');
        const simAlcance = document.getElementById('sim-alcance');

        function recalcularPlazo() {
            const tipo = simTipo.value;
            const area = Math.max(5, Math.min(2000, Number(simArea.value) || 40));
            const alcance = Number(simAlcance.value) || 1;
            const diasBasePorTipo = {
                pintura: { d1: 2, d2: 2, d3: Math.ceil(area / 22) + 2 },
                remodelacion: { d1: 4, d2: Math.ceil(area / 8) + 4, d3: Math.ceil(area / 10) + 4 },
                carpinteria: { d1: 3, d2: 3, d3: Math.ceil(area / 12) + 5 },
                construccion: { d1: 10, d2: Math.ceil(area / 3.2) + 15, d3: Math.ceil(area / 5.5) + 12 }
            };
            const base = diasBasePorTipo[tipo] || diasBasePorTipo.remodelacion;
            const f1 = Math.max(2, Math.round(base.d1 * alcance));
            const f2 = Math.max(2, Math.round(base.d2 * alcance));
            const f3 = Math.max(3, Math.round(base.d3 * alcance));
            const totalDias = f1 + f2 + f3;
            const semanas = Math.max(1, Math.ceil(totalDias / 5));

            document.getElementById('sim-fase-1').textContent = `${f1} días hábiles`;
            document.getElementById('sim-fase-2').textContent = `${f2} días hábiles`;
            document.getElementById('sim-fase-3').textContent = `${f3} días hábiles`;
            document.getElementById('sim-total-texto').textContent = `${totalDias} días hábiles (~${semanas} semana${semanas === 1 ? '' : 's'})`;
        }

        [simTipo, simArea, simAlcance].forEach(el => {
            el?.addEventListener('input', recalcularPlazo);
            el?.addEventListener('change', recalcularPlazo);
        });
        recalcularPlazo();
    }

    /* ======================================================================
       Agendador Interactivo de Visita Técnica (contacto.html)
       ====================================================================== */
    const formVisita = document.getElementById('form-visita');
    if (formVisita) {
        const inputFecha = document.getElementById('visita-fecha');
        const avisoFecha = document.getElementById('visita-aviso-fecha');
        const exitoCita = document.getElementById('visita-exito');
        const contenedorFechas = document.getElementById('fechas-rapidas');
        const botonesHorario = [...document.querySelectorAll('[data-horario]')];
        const btnIcs = document.getElementById('visita-descargar-ics');
        let horarioElegido = '10:00';

        function aISO(fecha) {
            const y = fecha.getFullYear();
            const m = String(fecha.getMonth() + 1).padStart(2, '0');
            const d = String(fecha.getDate()).padStart(2, '0');
            return `${y}-${m}-${d}`;
        }

        function esFinDeSemana(iso) {
            const [y, m, d] = iso.split('-').map(Number);
            const dia = new Date(y, m - 1, d).getDay();
            return dia === 0 || dia === 6;
        }

        function formatearFechaBonita(iso) {
            if (!iso) return 'Por seleccionar';
            const [y, m, d] = iso.split('-').map(Number);
            return new Date(y, m - 1, d).toLocaleDateString('es-PE', {
                weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
            });
        }

        function siguientesHabiles(cantidad = 6) {
            const resultado = [];
            const cursor = new Date();
            cursor.setHours(0, 0, 0, 0);
            cursor.setDate(cursor.getDate() + 1);
            while (resultado.length < cantidad) {
                const dia = cursor.getDay();
                if (dia !== 0 && dia !== 6) resultado.push(new Date(cursor));
                cursor.setDate(cursor.getDate() + 1);
            }
            return resultado;
        }

        const habiles = siguientesHabiles(6);
        const minimoISO = aISO(habiles[0]);
        if (inputFecha) {
            inputFecha.min = minimoISO;
            inputFecha.value = minimoISO;
        }

        function actualizarResumenCita() {
            const fechaISO = inputFecha?.value || '';
            const distrito = document.getElementById('visita-distrito')?.value.trim() || 'Por indicar';
            const direccion = document.getElementById('visita-direccion')?.value.trim() || 'Por confirmar';
            const tipo = document.getElementById('visita-tipo');
            const tipoTxt = tipo ? tipo.options[tipo.selectedIndex].textContent : '';
            document.getElementById('resumen-cita-fecha').textContent = formatearFechaBonita(fechaISO);
            document.getElementById('resumen-cita-hora').textContent = `${horarioElegido} hrs`;
            document.getElementById('resumen-cita-lugar').textContent = `${distrito}${direccion !== 'Por confirmar' ? ` — ${direccion}` : ''}`;
            document.getElementById('resumen-cita-tipo').textContent = tipoTxt;

            contenedorFechas?.querySelectorAll('[data-fecha-rapida]').forEach(btn => {
                btn.setAttribute('aria-pressed', String(btn.dataset.fechaRapida === fechaISO));
            });
        }

        if (contenedorFechas) {
            habiles.forEach((f, idx) => {
                const iso = aISO(f);
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'chip-fecha';
                btn.dataset.fechaRapida = iso;
                btn.setAttribute('aria-pressed', String(idx === 0));
                btn.textContent = f.toLocaleDateString('es-PE', { weekday: 'short', day: '2-digit', month: 'short' });
                btn.addEventListener('click', () => {
                    inputFecha.value = iso;
                    avisoFecha.hidden = true;
                    inputFecha.setCustomValidity('');
                    actualizarResumenCita();
                });
                contenedorFechas.append(btn);
            });
        }

        inputFecha?.addEventListener('change', () => {
            const val = inputFecha.value;
            if (!val) return;
            if (val < minimoISO) {
                inputFecha.value = minimoISO;
                avisoFecha.textContent = 'Solo se pueden agendar visitas a partir del siguiente día hábil.';
                avisoFecha.hidden = false;
            } else if (esFinDeSemana(val)) {
                avisoFecha.textContent = 'Nuestro horario de visitas técnicas es de lunes a viernes (8:00 a.m. a 6:00 p.m.). Por favor elige un día hábil.';
                avisoFecha.hidden = false;
                inputFecha.setCustomValidity('Selecciona una fecha de lunes a viernes.');
            } else {
                avisoFecha.hidden = true;
                inputFecha.setCustomValidity('');
            }
            actualizarResumenCita();
        });

        botonesHorario.forEach(btn => {
            btn.addEventListener('click', () => {
                horarioElegido = btn.dataset.horario;
                botonesHorario.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
                actualizarResumenCita();
            });
        });

        ['visita-distrito', 'visita-direccion', 'visita-tipo'].forEach(id => {
            document.getElementById(id)?.addEventListener('input', actualizarResumenCita);
            document.getElementById(id)?.addEventListener('change', actualizarResumenCita);
        });
        actualizarResumenCita();

        function generarICS() {
            const fechaISO = inputFecha.value;
            if (!fechaISO || esFinDeSemana(fechaISO)) {
                inputFecha.reportValidity();
                return;
            }
            const [y, m, d] = fechaISO.split('-').map(Number);
            const [hh, mm] = horarioElegido.split(':').map(Number);
            const pad = n => String(n).padStart(2, '0');
            const inicio = `${y}${pad(m)}${pad(d)}T${pad(hh)}${pad(mm)}00`;
            const finHora = hh + 1;
            const fin = `${y}${pad(m)}${pad(d)}T${pad(finHora)}${pad(mm)}00`;
            const ahora = new Date();
            const dtstamp = `${ahora.getUTCFullYear()}${pad(ahora.getUTCMonth() + 1)}${pad(ahora.getUTCDate())}T${pad(ahora.getUTCHours())}${pad(ahora.getUTCMinutes())}${pad(ahora.getUTCSeconds())}Z`;
            const distrito = document.getElementById('visita-distrito').value.trim() || 'Lima';
            const direccion = document.getElementById('visita-direccion').value.trim() || 'Dirección por confirmar';
            const nombre = document.getElementById('visita-nombre').value.trim() || 'Cliente';
            const escapar = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

            const ics = [
                'BEGIN:VCALENDAR',
                'VERSION:2.0',
                'PRODID:-//MV Arquitectura//Agenda Visita Tecnica//ES',
                'CALSCALE:GREGORIAN',
                'METHOD:PUBLISH',
                'BEGIN:VEVENT',
                `UID:mv-visita-${Date.now()}@mvarquitectura.pe`,
                `DTSTAMP:${dtstamp}`,
                `DTSTART;TZID=America/Lima:${inicio}`,
                `DTEND;TZID=America/Lima:${fin}`,
                'SUMMARY:Visita técnica — MV Arquitectura, Diseño y Construcción',
                `LOCATION:${escapar(`${direccion}, ${distrito}, Lima, Perú`)}`,
                `DESCRIPTION:${escapar(`Evaluación técnica solicitada por ${nombre}. Teléfono MV: +51 970 534 919. Correo: charmarva6789@gmail.com.`)}`,
                'END:VEVENT',
                'END:VCALENDAR'
            ].join('\r\n');

            const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const enlace = document.createElement('a');
            enlace.href = url;
            enlace.download = `visita-tecnica-mv-${fechaISO}.ics`;
            document.body.append(enlace);
            enlace.click();
            enlace.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            if (exitoCita) {
                exitoCita.textContent = 'Recordatorio de calendario (.ics) descargado. Ábrelo para añadir la visita a Google Calendar, Apple Calendar u Outlook.';
                exitoCita.hidden = false;
            }
        }

        btnIcs?.addEventListener('click', generarICS);

        formVisita.addEventListener('submit', evento => {
            evento.preventDefault();
            if (esFinDeSemana(inputFecha.value)) {
                avisoFecha.textContent = 'Selecciona un día hábil de lunes a viernes para continuar.';
                avisoFecha.hidden = false;
                inputFecha.setCustomValidity('Selecciona una fecha de lunes a viernes.');
            } else {
                inputFecha.setCustomValidity('');
            }
            if (!formVisita.reportValidity()) return;

            const nombre = document.getElementById('visita-nombre').value.trim();
            const telefono = document.getElementById('visita-telefono').value.trim();
            const distrito = document.getElementById('visita-distrito').value.trim();
            const direccion = document.getElementById('visita-direccion').value.trim();
            const tipoSel = document.getElementById('visita-tipo');
            const tipo = tipoSel.options[tipoSel.selectedIndex].textContent;
            const fechaBonita = formatearFechaBonita(inputFecha.value);

            const mensaje = [
                '*SOLICITUD DE VISITA TÉCNICA - MV ARQUITECTURA*',
                '',
                `• *Fecha sugerida:* ${fechaBonita}`,
                `• *Horario:* ${horarioElegido} hrs`,
                `• *Cliente:* ${nombre}`,
                `• *Teléfono:* ${telefono}`,
                `• *Distrito:* ${distrito}`,
                `• *Dirección referencial:* ${direccion}`,
                `• *Tipo de proyecto:* ${tipo}`,
                '',
                'Quedo atento a la confirmación de la visita técnica.'
            ].join('\n');

            window.open(`https://wa.me/51970534919?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener,noreferrer');
            if (exitoCita) {
                exitoCita.textContent = 'Se abrió WhatsApp con los datos de tu visita técnica. También puedes descargar el recordatorio .ics para tu calendario.';
                exitoCita.hidden = false;
            }
        });
    }

    /* ======================================================================
       Envío por WhatsApp del formulario de contacto (contacto.html)
       ====================================================================== */
    const formContacto = document.querySelector('#formulario-contacto form');
    const enviarContactoWhatsapp = document.getElementById('contacto-enviar-whatsapp');
    if (formContacto && enviarContactoWhatsapp) {
        enviarContactoWhatsapp.addEventListener('click', () => {
            if (!formContacto.reportValidity()) return;
            const dato = id => document.getElementById(id).value.trim();
            const asunto = document.getElementById('contacto-asunto');
            const motivo = asunto.options[asunto.selectedIndex].textContent;
            const mensaje = `*CONSULTA MV ARQUITECTURA*\n\nNombre: ${dato('contacto-nombre')}\nTeléfono: ${dato('contacto-telefono')}\nCorreo: ${dato('contacto-correo')}\nMotivo: ${motivo}\n\n${dato('contacto-mensaje')}`;
            window.open(`https://wa.me/51970534919?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener,noreferrer');
        });
    }
})();
