(() => {
    'use strict';

    const dinero = valor => `S/ ${Number(valor).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const decimal = (valor, digitos = 2) => Number(valor).toLocaleString('es-PE', { maximumFractionDigits: digitos });
    const normalizar = texto => String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
    const redondear = valor => Math.round(Number(valor) * 100) / 100;

    const cabecera = document.querySelector('header');
    if (cabecera) {
        const actualizarAltura = () => document.documentElement.style.setProperty('--altura-cabecera', `${cabecera.offsetHeight}px`);
        actualizarAltura();
        window.addEventListener('resize', actualizarAltura, { passive: true });
        if ('ResizeObserver' in window) new ResizeObserver(actualizarAltura).observe(cabecera);
        const menu = document.getElementById('menu-toggle');
        cabecera.querySelectorAll('nav a').forEach(enlace => enlace.addEventListener('click', () => {
            if (menu) menu.checked = false;
        }));
    }

    const nombrePagina = decodeURIComponent(location.pathname.split('/').pop() || 'index.html');
    const enlacesMenu = [...document.querySelectorAll('header nav a')];
    function marcarSeccionActual() {
        const enInicio = nombrePagina === 'index.html';
        const contactoInicio = enInicio ? document.getElementById('contacto') : null;
        const seVeContacto = contactoInicio && contactoInicio.getBoundingClientRect().top <= innerHeight * 0.55
            && contactoInicio.getBoundingClientRect().bottom > (cabecera?.offsetHeight || 0);
        const paginaActual = seVeContacto ? 'contacto.html' : nombrePagina;
        enlacesMenu.forEach(enlace => {
            const destino = new URL(enlace.getAttribute('href'), location.href);
            const nombreDestino = destino.pathname.split('/').pop() || 'index.html';
            const esContacto = nombreDestino === 'contacto.html' || enlace.textContent.trim() === 'Contacto';
            const coincide = paginaActual === 'contacto.html'
                ? esContacto
                : nombreDestino === paginaActual && !esContacto;
            enlace.classList.toggle('enlace-actual', coincide);
            if (coincide) enlace.setAttribute('aria-current', 'page');
            else enlace.removeAttribute('aria-current');
        });
        const enlaceLibro = document.querySelector('.pie-libro-enlace');
        if (nombrePagina === 'reclamaciones.html') enlaceLibro?.setAttribute('aria-current', 'page');
    }
    marcarSeccionActual();
    if (nombrePagina === 'index.html') {
        let pendiente = false;
        window.addEventListener('scroll', () => {
            if (pendiente) return;
            pendiente = true;
            requestAnimationFrame(() => { marcarSeccionActual(); pendiente = false; });
        }, { passive: true });
    }
    window.addEventListener('hashchange', marcarSeccionActual);

    document.querySelectorAll('input[data-telefono-numerico]').forEach(campo => {
        campo.addEventListener('input', () => {
            let digitos = campo.value.replace(/\D/g, '');
            if (digitos.length === 11 && digitos.startsWith('51')) digitos = digitos.slice(2);
            campo.value = digitos.slice(0, campo.maxLength);
        });
    });
    document.querySelectorAll('input[type="email"]').forEach(campo => {
        campo.addEventListener('blur', () => { campo.value = campo.value.trim(); });
    });
    document.querySelectorAll('input[required]:not([type="checkbox"]), textarea[required]').forEach(campo => {
        if (!['text', 'textarea'].includes(campo.type)) return;
        campo.addEventListener('blur', () => { campo.value = campo.value.trim(); });
    });

    const indice = [
        { titulo: 'Inicio', tipo: 'Sección', detalle: 'Presentación de MV Arquitectura y Construcción.', palabras: 'inicio portada hogar arquitectura', url: 'index.html' },
        { titulo: 'Servicios', tipo: 'Sección', detalle: 'Las 9 especialidades de remodelación y construcción.', palabras: 'servicios que ofrecemos trabajos especialidades', url: 'servicios.html' },
        { titulo: 'Proyectos y Portafolio', tipo: 'Sección', detalle: 'Casos ejecutados, fichas técnicas y comparador visual.', palabras: 'proyectos galeria portafolio fotos casos exito obras terminadas', url: 'proyectos.html' },
        { titulo: 'Comparador visual', tipo: 'Herramienta', detalle: 'Desliza y compara etapas de obra vs. resultados terminados.', palabras: 'comparador antes despues slider transformacion acabados', url: 'proyectos.html#comparador-visual' },
        { titulo: 'Asistente de proyecto', tipo: 'Herramienta', detalle: 'Responde 4 preguntas y recibe servicios sugeridos y estimado.', palabras: 'asistente guia recomendar cuestionario que necesito proyecto', url: 'index.html#asistente-proyecto' },
        { titulo: 'Preguntas frecuentes (FAQ)', tipo: 'Sección', detalle: 'Dudas sobre visitas, garantía, pagos y cobertura en Lima.', palabras: 'preguntas frecuentes faq dudas garantia pagos modalidad visita', url: 'index.html#preguntas-frecuentes' },
        { titulo: 'Testimonios de clientes', tipo: 'Sección', detalle: 'Experiencias de clientes en proyectos residenciales y comerciales.', palabras: 'testimonios reseñas opiniones clientes experiencias', url: 'index.html#testimonios' },
        { titulo: 'Nosotros', tipo: 'Sección', detalle: 'Conoce nuestro equipo, misión, visión y valores.', palabras: 'empresa nosotros mision vision equipo valores', url: 'nosotros.html' },
        { titulo: 'Proceso de trabajo', tipo: 'Sección', detalle: 'Visita técnica, ejecución, control de calidad y entrega.', palabras: 'proceso etapas metodologia visitas supervision', url: 'proceso.html' },
        { titulo: 'Simulador de plazos de obra', tipo: 'Herramienta', detalle: 'Calcula semanas aproximadas por fase según tipo de obra.', palabras: 'simulador plazo tiempo duracion semanas cronograma obra', url: 'proceso.html#simulador-plazo' },
        { titulo: 'Cotización', tipo: 'Sección', detalle: 'Solicita presupuesto por WhatsApp o genera una proforma PDF.', palabras: 'cotizar solicitar precio formulario whatsapp proforma pdf', url: 'cotizacion.html#formulario-cotizacion' },
        { titulo: 'Calculadora multi-ambiente', tipo: 'Herramienta', detalle: 'Calcula medidas, niveles de acabado, varios ambientes y costos.', palabras: 'calculadora calcular medidas m2 metros pintura ceramicos presupuesto estimador ambientes acabado', url: 'cotizacion.html#planificador-remodelacion' },
        { titulo: 'Cronograma estimado de obra', tipo: 'Herramienta', detalle: 'Línea de tiempo visual por partidas y días hábiles.', palabras: 'cronograma dias semanas gantt duracion calendario obra', url: 'cotizacion.html#plan-cronograma' },
        { titulo: 'Presupuesto por prioridades', tipo: 'Herramienta', detalle: 'Organiza los trabajos en etapas según tu inversión inicial.', palabras: 'prioridades presupuesto etapas dinero fases ahorrar planificador', url: 'cotizacion.html#plan-presupuesto' },
        { titulo: 'Agendar visita técnica', tipo: 'Herramienta', detalle: 'Elige fecha hábil, horario y descarga recordatorio (.ics).', palabras: 'agendar cita visita tecnica fecha horario calendario ics lima', url: 'contacto.html#agendar-visita' },
        { titulo: 'Contacto', tipo: 'Sección', detalle: 'Formulario, agenda de visita, teléfono, ubicación y WhatsApp.', palabras: 'contacto direccion ubicacion horario telefono mensaje correo', url: 'contacto.html' },
        { titulo: 'Libro de Reclamaciones', tipo: 'Trámite', detalle: 'Prepara una hoja de reclamo o queja para descargar y enviar.', palabras: 'reclamar reclamaciones queja reclamo consumidor incidencia libro atencion', url: 'reclamaciones.html' },
        { titulo: 'Albañilería y Obra Civil', tipo: 'Servicio', detalle: 'Demolición, muros, tarrajeo, nivelación, cerámicos y porcelanatos.', palabras: 'construccion ladrillos muro cemento enchapado azulejo piso losa', url: 'servicios.html#servicio-albanileria', servicio: 'Albañilería y Obra Civil' },
        { titulo: 'Pintura y Acabados', tipo: 'Servicio', detalle: 'Empastado, pintura interior, exterior, microcemento e impermeabilización.', palabras: 'pintar pared humedad fachada techo sellador', url: 'servicios.html#servicio-pintura', servicio: 'Pintura y Acabados' },
        { titulo: 'Carpintería', tipo: 'Servicio', detalle: 'Clósets, cocinas, puertas, zócalos y muebles a medida.', palabras: 'muebles melamina madera laminado gabinetes armarios', url: 'servicios.html#servicio-carpinteria', servicio: 'Carpintería' },
        { titulo: 'Electricidad e Iluminación', tipo: 'Servicio', detalle: 'Cableado, tableros, conexiones y luminarias LED.', palabras: 'electrica enchufe foco luces puntos corriente interruptor', url: 'servicios.html#servicio-electricidad', servicio: 'Electricidad e Iluminación' },
        { titulo: 'Vidriería y Ventanería', tipo: 'Servicio', detalle: 'Mamparas, barandas, espejos y ventanas de aluminio o PVC.', palabras: 'vidrio templado ventanas divisiones', url: 'servicios.html#servicio-vidrieria', servicio: 'Vidriería y Ventanería' },
        { titulo: 'Diseño de Interiores', tipo: 'Servicio', detalle: 'Distribución de espacios, acabados, iluminación y mobiliario.', palabras: 'interiorismo decoracion diseño salas dormitorios cocina', url: 'servicios.html#servicio-interiores', servicio: 'Diseño de Interiores' },
        { titulo: 'Mobiliario personalizado', tipo: 'Servicio', detalle: 'Cocinas, clósets y muebles a medida.', palabras: 'muebles melamina almacenamiento repisas armarios', url: 'servicios.html#servicio-mobiliario', servicio: 'Mobiliario personalizado' },
        { titulo: 'Obras menores', tipo: 'Servicio', detalle: 'Resanes, divisiones y adecuaciones puntuales.', palabras: 'drywall remodelacion reparar muro tarrajeo pequeñas obras', url: 'servicios.html#servicio-obras-menores', servicio: 'Obras menores' },
        { titulo: 'Mantenimiento', tipo: 'Servicio', detalle: 'Mantenimiento preventivo e impermeabilización.', palabras: 'humedad filtracion electricidad reparaciones revision techos', url: 'servicios.html#servicio-mantenimiento', servicio: 'Mantenimiento' }
    ];

    const cajaBusqueda = document.querySelector('.busqueda-sitio');
    if (cajaBusqueda) {
        const campo = cajaBusqueda.querySelector('input');
        const resultados = cajaBusqueda.querySelector('.resultados-busqueda');
        let sugerencias = [];
        let activo = -1;

        function cerrar() {
            resultados.hidden = true;
            campo.setAttribute('aria-expanded', 'false');
            activo = -1;
        }

        function marcarActivo() {
            resultados.querySelectorAll('.resultado-enlace').forEach((enlace, indiceEnlace) => {
                enlace.classList.toggle('resaltado', indiceEnlace === activo);
            });
        }

        function pintar() {
            const consulta = normalizar(campo.value);
            if (!consulta) {
                sugerencias = [
                    'Calculadora multi-ambiente',
                    'Asistente de proyecto',
                    'Agendar visita técnica',
                    'Proyectos y Portafolio',
                    'Preguntas frecuentes (FAQ)',
                    'Libro de Reclamaciones'
                ].map(titulo => indice.find(item => item.titulo === titulo)).filter(Boolean);
            } else {
                const palabras = consulta.split(' ');
                sugerencias = indice.map(item => {
                    const titulo = normalizar(item.titulo);
                    const texto = normalizar(`${item.titulo} ${item.detalle} ${item.palabras} ${item.tipo}`);
                    const coincide = palabras.every(p => texto.includes(p));
                    const puntuacion = (titulo === consulta ? 50 : 0) + (titulo.startsWith(consulta) ? 25 : 0) + (titulo.includes(consulta) ? 12 : 0) + palabras.filter(p => titulo.includes(p)).length * 4;
                    return { ...item, coincide, puntuacion };
                }).filter(item => item.coincide).sort((a, b) => b.puntuacion - a.puntuacion).slice(0, 8);
            }
            activo = -1;
            resultados.replaceChildren();
            if (!sugerencias.length) {
                const sinResultados = document.createElement('p');
                sinResultados.className = 'busqueda-vacia';
                sinResultados.textContent = 'No encontramos coincidencias. Prueba con «pintura», «visita», «proyectos» o «presupuesto».';
                resultados.append(sinResultados);
            }
            sugerencias.forEach(item => {
                const fila = document.createElement('div');
                fila.className = 'resultado-fila';
                const enlace = document.createElement('a');
                enlace.href = item.url;
                enlace.className = 'resultado-enlace';
                enlace.setAttribute('role', 'option');
                enlace.setAttribute('aria-selected', 'false');
                const tipo = document.createElement('span');
                tipo.className = 'resultado-tipo';
                tipo.textContent = item.tipo;
                const titulo = document.createElement('strong');
                titulo.textContent = item.titulo;
                const detalle = document.createElement('small');
                detalle.textContent = item.detalle;
                enlace.append(tipo, titulo, detalle);
                fila.append(enlace);
                if (item.servicio) {
                    const cotizar = document.createElement('a');
                    cotizar.className = 'resultado-cotizar';
                    cotizar.href = `cotizacion.html?servicio=${encodeURIComponent(item.servicio)}#formulario-cotizacion`;
                    cotizar.textContent = 'Cotizar';
                    cotizar.setAttribute('aria-label', `Cotizar ${item.titulo}`);
                    fila.append(cotizar);
                }
                resultados.append(fila);
            });
            resultados.hidden = false;
            campo.setAttribute('aria-expanded', 'true');
        }
        campo.addEventListener('focus', pintar);
        campo.addEventListener('input', pintar);
        campo.addEventListener('keydown', evento => {
            if (evento.key === 'Escape') cerrar();
            if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
                evento.preventDefault();
                if (resultados.hidden) pintar();
                if (sugerencias.length) activo = (activo + (evento.key === 'ArrowDown' ? 1 : -1) + sugerencias.length) % sugerencias.length;
                marcarActivo();
            }
            if (evento.key === 'Enter' && sugerencias.length) {
                evento.preventDefault();
                window.location.href = sugerencias[activo < 0 ? 0 : activo].url;
            }
        });
        document.addEventListener('pointerdown', evento => {
            if (!cajaBusqueda.contains(evento.target)) cerrar();
        });
        document.addEventListener('keydown', evento => {
            if (evento.key === 'Escape') cerrar();
        });
    }

    /* ======================================================================
       Cotizador Avanzado (Multi-ambiente, Acabados, Cronograma, Proforma y Borrador)
       ====================================================================== */
    const formulario = document.getElementById('form-cotizacion');
    if (!formulario) return;

    const $ = id => document.getElementById(id);
    const CLAVE_BORRADOR = 'mv-borrador-cotizacion-v1';
    const servicios = [...document.querySelectorAll('input[name="servicios"]')];

    const nivelesAcabado = {
        estandar: { nombre: 'Estándar', factor: 1, descripcion: 'Materiales funcionales y certificados' },
        intermedio: { nombre: 'Intermedio', factor: 1.25, descripcion: 'Acabados modernos y mayor durabilidad' },
        premium: { nombre: 'Premium', factor: 1.6, descripcion: 'Alta gama y detalle arquitectónico' }
    };

    const trabajos = [
        { id: 'retiro', nombre: 'Retiro de piso existente', unidad: 'm²', base: 'piso', tarifa: 38, prioridad: 2, categoria: 'Albañilería y Obra Civil', rendimientoDia: 18, minDias: 1 },
        { id: 'base', nombre: 'Preparación y nivelación de base', unidad: 'm²', base: 'piso', tarifa: 45, prioridad: 1, automatico: true, categoria: 'Albañilería y Obra Civil', rendimientoDia: 20, minDias: 2 },
        { id: 'impermeabilizacion', nombre: 'Impermeabilización de superficie', unidad: 'm²', base: 'piso', tarifa: 70, prioridad: 1, categoria: 'Pintura y Acabados', rendimientoDia: 22, minDias: 2 },
        { id: 'piso', nombre: 'Colocación de cerámico o porcelanato', unidad: 'm²', base: 'piso', tarifa: 155, prioridad: 2, categoria: 'Albañilería y Obra Civil', rendimientoDia: 12, minDias: 2 },
        { id: 'humedad', nombre: 'Tratamiento previo de humedad', unidad: 'm²', base: 'humedad', tarifa: 85, prioridad: 1, categoria: 'Pintura y Acabados', rendimientoDia: 10, minDias: 2 },
        { id: 'pintura', nombre: 'Pintura de paredes (2 manos)', unidad: 'm²', base: 'pared', tarifa: 32, prioridad: 2, categoria: 'Pintura y Acabados', rendimientoDia: 35, minDias: 2 },
        { id: 'electricidad', nombre: 'Instalación de puntos eléctricos', unidad: 'punto', base: 'puntos', tarifa: 180, prioridad: 1, categoria: 'Electricidad e Iluminación', rendimientoDia: 5, minDias: 1 },
        { id: 'luces', nombre: 'Instalación de luminarias LED', unidad: 'unidad', base: 'luces', tarifa: 135, prioridad: 3, categoria: 'Electricidad e Iluminación', rendimientoDia: 8, minDias: 1 },
        { id: 'muebles', nombre: 'Muebles a medida', unidad: 'metro lineal', base: 'muebles', tarifa: 950, prioridad: 3, categoria: 'Carpintería', rendimientoDia: 1.2, minDias: 4 }
    ];

    const tarifasGenerales = {
        'Albañilería y Obra Civil': 65,
        'Pintura y Acabados': 22,
        'Carpintería': 85,
        'Electricidad e Iluminación': 35,
        'Vidriería y Ventanería': 75,
        'Diseño de Interiores': 45,
        'Mobiliario personalizado': 80,
        'Obras menores': 55,
        'Mantenimiento': 40
    };

    const seleccionados = new Set();
    let nivelAcabadoActual = 'estandar';
    let tarifasPersonalizadas = false;
    const tarifas = Object.fromEntries(trabajos.map(t => [t.id, t.tarifa]));
    const prioridades = Object.fromEntries(trabajos.map(t => [t.id, t.prioridad]));
    let ambientesGuardados = [];
    let indiceEdicion = -1;
    let ultimoCalculo = null;
    let ultimoPlan = null;
    let ultimoCronograma = null;
    let textoProformaActual = '';
    let restaurandoBorrador = false;
    let timerBorrador = null;

    function leerNumero(id) {
        const campo = $(id);
        if (!campo || campo.value.trim() === '') return null;
        const valor = Number(campo.value);
        return Number.isFinite(valor) ? valor : null;
    }

    function aplicarFactorAcabado(nivel, conservarPersonalizadas = false) {
        if (!nivelesAcabado[nivel]) return;
        nivelAcabadoActual = nivel;
        const factor = nivelesAcabado[nivel].factor;
        if (!conservarPersonalizadas) {
            trabajos.forEach(t => { tarifas[t.id] = redondear(t.tarifa * factor); });
            tarifasPersonalizadas = false;
        }
        document.querySelectorAll('[data-acabado]').forEach(btn => {
            btn.setAttribute('aria-pressed', String(btn.dataset.acabado === nivel));
        });
        const btnResetTarifas = $('btn-restablecer-tarifas');
        if (btnResetTarifas) btnResetTarifas.hidden = !tarifasPersonalizadas;
    }

    function dimensiones() {
        const largo = leerNumero('largo-plan');
        const ancho = leerNumero('ancho-plan');
        const alto = leerNumero('alto-plan');
        const vanos = seleccionados.has('pintura') ? leerNumero('vanos-plan') : 0;
        const humedad = seleccionados.has('humedad') ? leerNumero('humedad-plan') : null;
        const puntos = seleccionados.has('electricidad') ? leerNumero('puntos-plan') : null;
        const luces = seleccionados.has('luces') ? leerNumero('luces-plan') : null;
        const muebles = seleccionados.has('muebles') ? leerNumero('muebles-plan') : null;
        const ambas = largo !== null && ancho !== null;
        const dimensionesValidas = ambas && largo > 0 && ancho > 0 && largo <= 500 && ancho <= 500;
        const alturaValida = alto !== null && alto >= 1.5 && alto <= 10;
        const piso = dimensionesValidas ? largo * ancho : (leerNumero('area') > 0 ? leerNumero('area') : null);
        const paredBruta = dimensionesValidas && alturaValida ? 2 * (largo + ancho) * alto : null;
        const pared = paredBruta !== null && vanos !== null && vanos >= 0 && vanos <= paredBruta ? paredBruta - vanos : null;
        const problemas = [];
        if ((largo !== null || ancho !== null) && !dimensionesValidas) problemas.push('Completa largo y ancho con valores positivos válidos.');
        if (paredBruta !== null && (vanos === null || vanos < 0 || vanos > paredBruta)) problemas.push('El área de puertas y ventanas no puede superar la de paredes.');
        for (const [valor, etiqueta] of [[humedad, 'La superficie con humedad'], [puntos, 'Los puntos eléctricos'], [luces, 'Las luminarias'], [muebles, 'Los muebles lineales']]) {
            if (valor !== null && valor < 0) problemas.push(`${etiqueta} no pueden tener valores negativos.`);
        }
        if (humedad !== null && pared !== null && humedad > pared) problemas.push('La superficie con humedad supera el área de paredes.');
        if (seleccionados.has('pintura') && !alturaValida) problemas.push('Ingresa una altura válida para las paredes.');
        if (puntos !== null && !Number.isInteger(puntos)) problemas.push('Los puntos eléctricos deben ser números enteros.');
        if (luces !== null && !Number.isInteger(luces)) problemas.push('Las luminarias deben ser números enteros.');
        const valorSeguro = n => n !== null && n >= 0 ? n : null;
        return { largo, ancho, alto, piso, pared, vanos, humedad: valorSeguro(humedad), puntos: valorSeguro(puntos), luces: valorSeguro(luces), muebles: valorSeguro(muebles), problemas, dimensionesValidas };
    }

    function seleccionEfectiva(conjunto = seleccionados) {
        const ids = new Set(conjunto);
        if (ids.has('piso') || ids.has('impermeabilizacion')) ids.add('base');
        return trabajos.filter(trabajo => ids.has(trabajo.id));
    }

    function obtenerDependencias(id, ids) {
        if (id === 'base' && ids.has('retiro')) return ['retiro'];
        if (id === 'impermeabilizacion' && ids.has('base')) return ['base'];
        if (id === 'piso') return ['base', ...(ids.has('impermeabilizacion') ? ['impermeabilizacion'] : [])];
        if (id === 'pintura' && ids.has('humedad')) return ['humedad'];
        if (id === 'luces' && ids.has('electricidad')) return ['electricidad'];
        return [];
    }

    function calcularDiasPartida(trabajo, cantidad) {
        if (cantidad === null || cantidad <= 0) return trabajo.minDias || 1;
        return Math.max(trabajo.minDias || 1, Math.ceil(cantidad / (trabajo.rendimientoDia || 10)));
    }

    function calcularCronogramaPartidas(listaPartidas) {
        if (!listaPartidas.length) return null;
        // Agrupar por ambiente para programar en secuencia lógica por ambiente (con traslape moderado)
        const grupos = new Map();
        listaPartidas.forEach(item => {
            const clave = item.ambiente || 'Ambiente principal';
            if (!grupos.has(clave)) grupos.set(clave, []);
            grupos.get(clave).push(item);
        });

        const barras = [];
        let offsetAmbiente = 0;
        let finGlobal = 0;

        for (const [nombreAmbiente, items] of grupos.entries()) {
            const ids = new Set(items.map(i => i.baseId || i.id));
            const mapaFin = new Map();
            let pendientes = [...items];
            let finGrupo = offsetAmbiente;
            let iteraciones = 0;

            while (pendientes.length && iteraciones < 30) {
                iteraciones++;
                const siguientes = [];
                pendientes.forEach(item => {
                    const idBase = item.baseId || item.id;
                    const deps = obtenerDependencias(idBase, ids);
                    if (deps.every(d => mapaFin.has(d))) {
                        const inicio = deps.length
                            ? Math.max(...deps.map(d => mapaFin.get(d)))
                            : offsetAmbiente;
                        const duracion = calcularDiasPartida(item, item.cantidad);
                        const fin = inicio + duracion;
                        mapaFin.set(idBase, fin);
                        finGrupo = Math.max(finGrupo, fin);
                        barras.push({
                            ambiente: nombreAmbiente,
                            nombre: grupos.size > 1 ? `${nombreAmbiente} · ${item.nombreBase || item.nombre}` : (item.nombreBase || item.nombre),
                            inicio,
                            fin,
                            duracion
                        });
                    } else {
                        siguientes.push(item);
                    }
                });
                if (siguientes.length === pendientes.length) {
                    // Fallback seguro
                    siguientes.forEach(item => {
                        const duracion = calcularDiasPartida(item, item.cantidad);
                        const inicio = finGrupo;
                        const fin = inicio + duracion;
                        barras.push({
                            ambiente: nombreAmbiente,
                            nombre: grupos.size > 1 ? `${nombreAmbiente} · ${item.nombreBase || item.nombre}` : (item.nombreBase || item.nombre),
                            inicio,
                            fin,
                            duracion
                        });
                        finGrupo = fin;
                    });
                    break;
                }
                pendientes = siguientes;
            }
            finGlobal = Math.max(finGlobal, finGrupo);
            // El siguiente ambiente puede arrancar con 40% de avance del anterior (equipos en paralelo)
            offsetAmbiente = Math.max(offsetAmbiente + 1, Math.floor(offsetAmbiente + (finGrupo - offsetAmbiente) * 0.55));
        }

        const diasTotales = Math.max(1, finGlobal);
        const semanas = Math.max(1, Math.ceil(diasTotales / 5));
        return { diasTotales, semanas, barras: barras.sort((a, b) => a.inicio - b.inicio || a.fin - b.fin) };
    }

    function crearTrabajos() {
        const contenedor = $('lista-trabajos');
        contenedor.replaceChildren();
        const etiquetas = {
            retiro: 'Retirar piso',
            impermeabilizacion: 'Impermeabilizar',
            piso: 'Colocar piso',
            humedad: 'Tratar humedad',
            pintura: 'Pintar paredes',
            electricidad: 'Puntos eléctricos',
            luces: 'Luminarias LED',
            muebles: 'Muebles a medida'
        };
        trabajos.filter(t => !t.automatico).forEach(trabajo => {
            const etiqueta = document.createElement('label');
            etiqueta.className = 'tarjeta-trabajo';
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.value = trabajo.id;
            checkbox.setAttribute('aria-label', trabajo.nombre);
            const texto = document.createElement('span');
            const nombre = document.createElement('strong');
            nombre.textContent = etiquetas[trabajo.id] || trabajo.nombre;
            texto.append(nombre);
            etiqueta.append(checkbox, texto);
            contenedor.append(etiqueta);
            checkbox.addEventListener('change', () => {
                if (checkbox.checked) {
                    seleccionados.add(trabajo.id);
                    const categoria = servicios.find(s => s.value === trabajo.categoria);
                    if (categoria) categoria.checked = true;
                } else {
                    seleccionados.delete(trabajo.id);
                }
                etiqueta.classList.toggle('seleccionado', checkbox.checked);
                actualizar();
            });
        });
    }

    function sincronizarCheckboxesTrabajos() {
        document.querySelectorAll('#lista-trabajos input[type="checkbox"]').forEach(cb => {
            const marcado = seleccionados.has(cb.value);
            cb.checked = marcado;
            cb.closest('.tarjeta-trabajo')?.classList.toggle('seleccionado', marcado);
        });
    }

    function datosCalculo() {
        const medidas = dimensiones();
        const ids = seleccionEfectiva();
        const ambienteActual = $('ambiente-plan')?.value || 'Ambiente';
        const valores = ids.map(trabajo => {
            let cantidad = medidas[trabajo.base];
            if (cantidad !== null && cantidad <= 0) cantidad = null;
            if (trabajo.base === 'humedad' && medidas.pared !== null && cantidad > medidas.pared) cantidad = null;
            return {
                ...trabajo,
                baseId: trabajo.id,
                nombreBase: trabajo.nombre,
                ambiente: ambienteActual,
                acabado: nivelAcabadoActual,
                cantidad,
                tarifa: tarifas[trabajo.id],
                costo: cantidad === null ? null : redondear(cantidad * tarifas[trabajo.id])
            };
        });
        const falta = valores.filter(v => v.costo === null);
        const subtotalActual = redondear(valores.reduce((suma, v) => suma + (v.costo || 0), 0));
        return { medidas, valores, falta, subtotal: subtotalActual, ambienteActual };
    }

    function obtenerConsolidado(calculo) {
        const habitaciones = [];
        ambientesGuardados.forEach((amb, idx) => {
            if (idx === indiceEdicion) return;
            habitaciones.push(amb);
        });

        const actualCompleto = calculo.valores.length > 0 && !calculo.falta.length && !calculo.medidas.problemas.length;
        const actualParcial = calculo.valores.length > 0 && (calculo.falta.length > 0 || calculo.medidas.problemas.length > 0);

        const partidasTotales = [];
        habitaciones.forEach((amb, idx) => {
            amb.valores.forEach(v => {
                partidasTotales.push({
                    ...v,
                    id: `amb-${idx}-${v.baseId}`,
                    baseId: v.baseId,
                    ambiente: amb.ambiente,
                    acabado: amb.acabado,
                    nombreBase: v.nombreBase || v.nombre,
                    nombre: `${amb.ambiente}: ${v.nombreBase || v.nombre}`
                });
            });
        });

        if (actualCompleto) {
            const prefijo = habitaciones.length > 0 ? `${calculo.ambienteActual}: ` : '';
            calculo.valores.forEach(v => {
                partidasTotales.push({
                    ...v,
                    id: habitaciones.length > 0 ? `actual-${v.baseId}` : v.baseId,
                    baseId: v.baseId,
                    ambiente: calculo.ambienteActual,
                    acabado: nivelAcabadoActual,
                    nombreBase: v.nombreBase,
                    nombre: `${prefijo}${v.nombreBase}`
                });
            });
        }

        const subtotalGuardados = redondear(habitaciones.reduce((s, a) => s + a.subtotal, 0));
        const totalConsolidado = redondear(subtotalGuardados + (actualCompleto ? calculo.subtotal : (habitaciones.length === 0 ? calculo.subtotal : 0)));
        return {
            habitacionesGuardadas: habitaciones,
            actualCompleto,
            actualParcial,
            partidasTotales,
            subtotalGuardados,
            totalConsolidado
        };
    }

    function reemplazarContenido(nodo, mensaje, clase = '') {
        if (!nodo) return;
        const elemento = document.createElement('p');
        elemento.textContent = mensaje;
        elemento.className = clase;
        nodo.replaceChildren(elemento);
    }

    function actualizarMedidas(medidas) {
        let texto = seleccionados.size && [...seleccionados].every(id => ['electricidad', 'luces', 'muebles'].includes(id))
            ? 'Completa las cantidades de los trabajos elegidos.'
            : 'Ingresa largo y ancho para calcular el área.';
        if (medidas.dimensionesValidas) {
            texto = `Piso: ${decimal(medidas.piso)} m²`;
            if (seleccionados.has('pintura') && medidas.pared !== null) texto += `  ·  Paredes a pintar: ${decimal(medidas.pared)} m²`;
        } else if (medidas.piso !== null) {
            texto = `Área indicada: ${decimal(medidas.piso)} m²`;
        }
        if (medidas.problemas.length) texto = medidas.problemas.join(' ');
        $('medidas-resumen').textContent = texto;
        $('medidas-resumen').classList.toggle('medidas-error', medidas.problemas.length > 0);
    }

    function actualizarCamposOpcionales() {
        let visibles = 0;
        document.querySelectorAll('#medidas-complementarias [data-trabajo]').forEach(grupo => {
            const mostrar = seleccionados.has(grupo.dataset.trabajo);
            grupo.hidden = !mostrar;
            grupo.querySelectorAll('input').forEach(campo => { campo.disabled = !mostrar; });
            if (mostrar) visibles++;
        });
        $('medidas-complementarias').hidden = visibles === 0;
    }

    function pintarAmbientesGuardados() {
        const contenedor = $('lista-ambientes');
        if (!contenedor) return;
        if (!ambientesGuardados.length) {
            contenedor.hidden = true;
            contenedor.replaceChildren();
            return;
        }
        contenedor.hidden = false;
        contenedor.replaceChildren();
        const cab = document.createElement('div');
        cab.className = 'lista-ambientes-cabecera';
        const tit = document.createElement('strong');
        tit.textContent = `Ambientes agregados (${ambientesGuardados.length})`;
        const totalTxt = document.createElement('strong');
        const sumaAmb = ambientesGuardados.reduce((s, a) => s + a.subtotal, 0);
        totalTxt.textContent = `Acumulado: ${dinero(sumaAmb)}`;
        cab.append(tit, totalTxt);
        contenedor.append(cab);

        ambientesGuardados.forEach((amb, idx) => {
            const chip = document.createElement('div');
            chip.className = 'ambiente-chip';
            const info = document.createElement('div');
            info.className = 'ambiente-chip-info';
            const titulo = document.createElement('strong');
            titulo.textContent = `${amb.ambiente}${idx === indiceEdicion ? ' (editando)' : ''}`;
            const detalle = document.createElement('small');
            const etiquetaAcabado = nivelesAcabado[amb.acabado]?.nombre || 'Estándar';
            detalle.textContent = `${amb.resumenMedidas} · Acabado ${etiquetaAcabado} · ${amb.valores.length} partida${amb.valores.length === 1 ? '' : 's'} · ~${amb.diasEstimados} días háb.`;
            info.append(titulo, detalle);

            const acciones = document.createElement('div');
            acciones.className = 'ambiente-chip-acciones';
            const monto = document.createElement('span');
            monto.className = 'ambiente-chip-monto';
            monto.textContent = dinero(amb.subtotal);

            const btnEditar = document.createElement('button');
            btnEditar.type = 'button';
            btnEditar.className = 'btn-mini';
            btnEditar.textContent = 'Editar';
            btnEditar.addEventListener('click', () => cargarAmbienteParaEdicion(idx));

            const btnQuitar = document.createElement('button');
            btnQuitar.type = 'button';
            btnQuitar.className = 'btn-mini btn-mini-peligro';
            btnQuitar.textContent = 'Quitar';
            btnQuitar.setAttribute('aria-label', `Quitar ${amb.ambiente}`);
            btnQuitar.addEventListener('click', () => {
                if (indiceEdicion === idx) indiceEdicion = -1;
                else if (indiceEdicion > idx) indiceEdicion--;
                ambientesGuardados.splice(idx, 1);
                actualizarBotonAgregar();
                actualizar();
            });

            acciones.append(monto, btnEditar, btnQuitar);
            chip.append(info, acciones);
            contenedor.append(chip);
        });
    }

    function actualizarBotonAgregar() {
        const btn = $('btn-agregar-ambiente');
        if (!btn) return;
        btn.textContent = indiceEdicion >= 0 ? 'Guardar cambios del ambiente' : '+ Agregar ambiente al presupuesto';
    }

    function cargarAmbienteParaEdicion(idx) {
        const amb = ambientesGuardados[idx];
        if (!amb) return;
        indiceEdicion = idx;
        $('ambiente-plan').value = amb.ambienteBase || amb.ambiente;
        $('largo-plan').value = amb.largo ?? '';
        $('ancho-plan').value = amb.ancho ?? '';
        $('alto-plan').value = amb.alto ?? '2.40';
        $('vanos-plan').value = amb.vanos ?? '0';
        $('humedad-plan').value = amb.humedad ?? '';
        $('puntos-plan').value = amb.puntos ?? '';
        $('luces-plan').value = amb.luces ?? '';
        $('muebles-plan').value = amb.muebles ?? '';
        seleccionados.clear();
        (amb.seleccionados || []).forEach(id => seleccionados.add(id));
        sincronizarCheckboxesTrabajos();
        aplicarFactorAcabado(amb.acabado || 'estandar', true);
        if (amb.tarifas) Object.assign(tarifas, amb.tarifas);
        actualizarBotonAgregar();
        actualizar();
        $('ambiente-plan').focus();
    }

    function limpiarEditorAmbienteActual() {
        ['largo-plan', 'ancho-plan', 'humedad-plan', 'puntos-plan', 'luces-plan', 'muebles-plan'].forEach(id => {
            if ($(id)) $(id).value = '';
        });
        if ($('vanos-plan')) $('vanos-plan').value = '0';
        seleccionados.clear();
        sincronizarCheckboxesTrabajos();
        indiceEdicion = -1;
        actualizarBotonAgregar();
    }

    function guardarAmbienteActual() {
        const calculo = datosCalculo();
        if (!calculo.valores.length || calculo.falta.length || calculo.medidas.problemas.length) return;
        const baseNombre = $('ambiente-plan').value;
        const existentes = ambientesGuardados.filter((a, i) => i !== indiceEdicion && (a.ambienteBase === baseNombre || a.ambiente.startsWith(baseNombre))).length;
        const nombreEtiqueta = existentes > 0 && indiceEdicion < 0 ? `${baseNombre} ${existentes + 1}` : (indiceEdicion >= 0 ? ambientesGuardados[indiceEdicion].ambiente : baseNombre);
        const cronoAmb = calcularCronogramaPartidas(calculo.valores);
        const resumenMedidas = calculo.medidas.dimensionesValidas
            ? `${decimal(calculo.medidas.largo)} × ${decimal(calculo.medidas.ancho)} m (${decimal(calculo.medidas.piso)} m²)`
            : (calculo.medidas.piso ? `${decimal(calculo.medidas.piso)} m²` : 'Por cantidades');
        const registro = {
            ambiente: nombreEtiqueta,
            ambienteBase: baseNombre,
            acabado: nivelAcabadoActual,
            largo: $('largo-plan').value,
            ancho: $('ancho-plan').value,
            alto: $('alto-plan').value,
            vanos: $('vanos-plan').value,
            humedad: $('humedad-plan').value,
            puntos: $('puntos-plan').value,
            luces: $('luces-plan').value,
            muebles: $('muebles-plan').value,
            seleccionados: [...seleccionados],
            tarifas: { ...tarifas },
            resumenMedidas,
            valores: calculo.valores.map(v => ({ ...v, ambiente: nombreEtiqueta })),
            subtotal: calculo.subtotal,
            diasEstimados: cronoAmb ? cronoAmb.diasTotales : 1
        };
        if (indiceEdicion >= 0) {
            ambientesGuardados[indiceEdicion] = registro;
        } else {
            ambientesGuardados.push(registro);
        }
        limpiarEditorAmbienteActual();
        actualizar();
    }

    function pintarDesglose(calculo) {
        const contenedor = $('desglose-plan');
        contenedor.replaceChildren();
        if (!calculo.valores.length) {
            reemplazarContenido(contenedor, ambientesGuardados.length
                ? 'Ambiente listo para agregar otro espacio. El acumulado de tus ambientes aparece arriba.'
                : 'Marca los trabajos para ver un cálculo desglosado y ajustar cada tarifa.');
            return;
        }
        calculo.valores.forEach(trabajo => {
            const fila = document.createElement('div');
            fila.className = 'fila-desglose';
            const etiqueta = document.createElement('div');
            etiqueta.className = 'concepto-desglose';
            const nombre = document.createElement('strong');
            nombre.textContent = trabajo.nombre;
            const cantidad = document.createElement('small');
            cantidad.textContent = trabajo.cantidad === null ? `Faltan medidas (${trabajo.unidad})` : `${decimal(trabajo.cantidad)} ${trabajo.unidad}`;
            etiqueta.append(nombre, cantidad);
            const precio = document.createElement('label');
            precio.className = 'precio-unitario';
            const subetiqueta = document.createElement('span');
            subetiqueta.textContent = `S/ por ${trabajo.unidad}`;
            const campo = document.createElement('input');
            campo.type = 'number';
            campo.min = '0';
            campo.max = '10000000';
            campo.step = '0.01';
            campo.value = Number(trabajo.tarifa).toFixed(2);
            campo.inputMode = 'decimal';
            campo.dataset.tarifa = trabajo.id;
            campo.setAttribute('aria-label', `Tarifa en soles por ${trabajo.unidad} para ${trabajo.nombre}`);
            precio.append(subetiqueta, campo);
            const importe = document.createElement('strong');
            importe.className = 'importe-desglose';
            importe.textContent = trabajo.costo === null ? 'Pendiente' : dinero(trabajo.costo);
            fila.append(etiqueta, precio, importe);
            contenedor.append(fila);
        });
    }

    function pintarTotal(calculo, consolidado) {
        const total = $('monto-estimado');
        const descripcion = $('detalle-estimado');
        const etiqueta = $('etiqueta-monto');
        const nombreAcabado = nivelesAcabado[nivelAcabadoActual]?.nombre || 'Estándar';

        if (consolidado.habitacionesGuardadas.length > 0) {
            const numAmbientes = consolidado.habitacionesGuardadas.length + (consolidado.actualCompleto ? 1 : 0);
            total.textContent = dinero(consolidado.totalConsolidado);
            etiqueta.textContent = consolidado.actualParcial
                ? 'Total acumulado (ambiente actual incompleto)'
                : `Total consolidado (${numAmbientes} ambiente${numAmbientes === 1 ? '' : 's'})`;
            descripcion.textContent = consolidado.actualParcial
                ? `${consolidado.habitacionesGuardadas.length} ambiente(s) listo(s). Completa los datos del ambiente actual para sumarlo.`
                : `${consolidado.partidasTotales.length} partidas totales · Nivel actual: ${nombreAcabado}.`;
            return;
        }

        if (calculo.medidas.problemas.length) {
            total.textContent = '—';
            etiqueta.textContent = 'Importe de referencia';
            descripcion.textContent = 'Revisa las medidas indicadas antes de continuar.';
            return;
        }
        if (calculo.valores.length) {
            const pendientes = calculo.falta.length;
            const validos = calculo.valores.length - pendientes;
            total.textContent = validos ? dinero(calculo.subtotal) : '—';
            etiqueta.textContent = pendientes ? 'Subtotal parcial' : `Importe de referencia · Acabado ${nombreAcabado}`;
            descripcion.textContent = pendientes
                ? `Completa los datos de ${calculo.falta.map(t => t.nombre.toLowerCase()).join(', ')} para obtener el total.`
                : `${calculo.valores.length} partida${calculo.valores.length === 1 ? '' : 's'} incluida${calculo.valores.length === 1 ? '' : 's'} en el cálculo.`;
            return;
        }
        const area = leerNumero('area');
        const elegidos = servicios.filter(s => s.checked);
        if (area !== null && area > 0 && elegidos.length) {
            const factor = nivelesAcabado[nivelAcabadoActual]?.factor || 1;
            const subtotal = redondear(elegidos.reduce((suma, s) => suma + (tarifasGenerales[s.value] || 0) * area * factor, 0));
            total.textContent = dinero(subtotal);
            etiqueta.textContent = `Estimación general · Acabado ${nombreAcabado}`;
            descripcion.textContent = 'Referencia rápida basada en el área y nivel de acabado. Selecciona trabajos para precisar.';
        } else {
            total.textContent = '—';
            etiqueta.textContent = 'Importe de referencia';
            descripcion.textContent = 'Selecciona los trabajos e indica las medidas.';
        }
    }

    function pintarCronograma(consolidado) {
        const contenedor = $('resultado-cronograma');
        const btnCopiar = $('btn-copiar-cronograma');
        if (!contenedor) return;
        if (btnCopiar) btnCopiar.disabled = true;
        ultimoCronograma = null;

        if (!consolidado.partidasTotales.length) {
            reemplazarContenido(contenedor, 'Selecciona trabajos con medidas completas en la calculadora para estimar la duración y secuencia de obra.');
            return;
        }

        const crono = calcularCronogramaPartidas(consolidado.partidasTotales);
        if (!crono) return;
        ultimoCronograma = crono;
        contenedor.replaceChildren();

        const resumen = document.createElement('div');
        resumen.className = 'cronograma-resumen';
        for (const [rotulo, valor] of [
            ['Duración aproximada', `${crono.diasTotales} día${crono.diasTotales === 1 ? '' : 's'} hábil${crono.diasTotales === 1 ? '' : 'es'}`],
            ['Plazo en semanas', `${crono.semanas} semana${crono.semanas === 1 ? '' : 's'} aprox.`],
            ['Partidas en secuencia', `${crono.barras.length} actividad${crono.barras.length === 1 ? '' : 'es'}`]
        ]) {
            const box = document.createElement('div');
            const sm = document.createElement('small');
            sm.textContent = rotulo;
            const st = document.createElement('strong');
            st.textContent = valor;
            box.append(sm, st);
            resumen.append(box);
        }
        contenedor.append(resumen);

        const listaBarras = document.createElement('div');
        listaBarras.className = 'cronograma-barras';
        crono.barras.forEach(barra => {
            const fila = document.createElement('div');
            fila.className = 'cronograma-fila';
            const top = document.createElement('div');
            top.className = 'cronograma-fila-top';
            const nom = document.createElement('strong');
            nom.textContent = barra.nombre;
            const rango = document.createElement('span');
            rango.textContent = barra.duracion === 1
                ? `Día ${barra.inicio + 1} (1 día)`
                : `Días ${barra.inicio + 1}–${barra.fin} (${barra.duracion} días)`;
            top.append(nom, rango);

            const pista = document.createElement('div');
            pista.className = 'cronograma-pista';
            const bloque = document.createElement('div');
            bloque.className = 'cronograma-bloque';
            const izq = (barra.inicio / crono.diasTotales) * 100;
            const ancho = (barra.duracion / crono.diasTotales) * 100;
            bloque.style.left = `${izq}%`;
            bloque.style.width = `${Math.max(4, ancho)}%`;
            pista.append(bloque);

            fila.append(top, pista);
            listaBarras.append(fila);
        });
        contenedor.append(listaBarras);

        const nota = document.createElement('p');
        nota.className = 'nota-etapas';
        nota.textContent = 'Plazo referencial considerando jornadas de lunes a viernes y secuencia técnica (demolición → preparación → acabados → instalaciones finales).';
        contenedor.append(nota);

        if (btnCopiar) btnCopiar.disabled = false;
    }

    function pintarPrioridades(consolidado) {
        const lista = $('prioridades-trabajos');
        lista.replaceChildren();
        const partidas = consolidado.partidasTotales;
        if (!partidas.length) {
            reemplazarContenido(lista, 'Los trabajos que selecciones arriba aparecerán aquí para que indiques su prioridad.');
            return;
        }
        partidas.forEach(trabajo => {
            const clavePrio = trabajo.id;
            const valorActual = prioridades[clavePrio] ?? prioridades[trabajo.baseId] ?? 2;
            const fila = document.createElement('div');
            fila.className = 'fila-prioridad';
            const titulo = document.createElement('span');
            titulo.textContent = trabajo.nombre;
            const etiqueta = document.createElement('label');
            etiqueta.textContent = 'Prioridad: ';
            const select = document.createElement('select');
            select.dataset.prioridad = clavePrio;
            select.setAttribute('aria-label', `Prioridad de ${trabajo.nombre}`);
            [[1, 'Alta'], [2, 'Media'], [3, 'Baja']].forEach(([valor, texto]) => {
                const opcion = document.createElement('option');
                opcion.value = String(valor);
                opcion.textContent = texto;
                select.append(opcion);
            });
            select.value = String(valorActual);
            etiqueta.append(select);
            fila.append(titulo, etiqueta);
            lista.append(fila);
        });
    }

    function planificar(calculo, consolidado) {
        const presupuesto = leerNumero('presupuesto-maximo');
        const contenedor = $('resultado-presupuesto');
        $('btn-copiar-plan').disabled = true;
        ultimoPlan = null;

        const partidas = consolidado.partidasTotales;
        if (!partidas.length) {
            reemplazarContenido(contenedor, 'Selecciona trabajos con medidas completas en la calculadora para organizar sus prioridades.');
            return;
        }
        if (consolidado.actualParcial && !consolidado.habitacionesGuardadas.length) {
            reemplazarContenido(contenedor, 'Completa las medidas y cantidades pendientes antes de generar un plan fiable para todas las partidas.', 'mensaje-pendiente');
            return;
        }
        if (presupuesto === null || presupuesto <= 0 || presupuesto > 10000000) {
            reemplazarContenido(contenedor, 'Indica cuánto puedes invertir en la primera etapa para calcular qué trabajos caben.', 'mensaje-pendiente');
            return;
        }

        // Dependencias evaluadas por ambiente
        const idsPorAmbiente = new Map();
        partidas.forEach(p => {
            if (!idsPorAmbiente.has(p.ambiente)) idsPorAmbiente.set(p.ambiente, new Set());
            idsPorAmbiente.get(p.ambiente).add(p.baseId);
        });
        const depsDe = item => obtenerDependencias(item.baseId, idsPorAmbiente.get(item.ambiente) || new Set())
            .map(depBase => `${item.ambiente}::${depBase}`);
        const claveDe = item => `${item.ambiente}::${item.baseId}`;
        const prioDe = item => prioridades[item.id] ?? prioridades[item.baseId] ?? 2;

        let pendientes = [...partidas];
        const primeraEtapa = [];
        let invertido = 0;
        while (pendientes.length) {
            const finalizados = new Set(primeraEtapa.map(claveDe));
            const candidatos = pendientes.filter(v => depsDe(v).every(dep => finalizados.has(dep)))
                .sort((a, b) => prioDe(a) - prioDe(b)
                    || trabajos.findIndex(t => t.id === a.baseId) - trabajos.findIndex(t => t.id === b.baseId));
            const elegido = candidatos.find(v => invertido + v.costo <= presupuesto + 0.0001);
            if (!elegido) break;
            primeraEtapa.push(elegido);
            invertido = redondear(invertido + elegido.costo);
            pendientes = pendientes.filter(v => v.id !== elegido.id);
        }
        const segundaEtapa = [];
        while (pendientes.length) {
            const finalizados = new Set([...primeraEtapa, ...segundaEtapa].map(claveDe));
            const candidatos = pendientes.filter(v => depsDe(v).every(dep => finalizados.has(dep)))
                .sort((a, b) => prioDe(a) - prioDe(b)
                    || trabajos.findIndex(t => t.id === a.baseId) - trabajos.findIndex(t => t.id === b.baseId));
            const elegido = candidatos[0] || pendientes[0];
            if (!elegido) break;
            segundaEtapa.push(elegido);
            pendientes = pendientes.filter(v => v.id !== elegido.id);
        }

        ultimoPlan = {
            presupuesto,
            primeraEtapa,
            segundaEtapa,
            invertido,
            pendiente: redondear(segundaEtapa.reduce((s, v) => s + v.costo, 0))
        };
        contenedor.replaceChildren();
        const resumen = document.createElement('div');
        resumen.className = 'resumen-etapas';
        for (const [rotulo, monto] of [['Presupuesto de etapa 1', presupuesto], ['Asignado a etapa 1', invertido], ['Disponible', Math.max(0, presupuesto - invertido)]]) {
            const dato = document.createElement('div');
            const texto = document.createElement('small');
            texto.textContent = rotulo;
            const valor = document.createElement('strong');
            valor.textContent = dinero(monto);
            dato.append(texto, valor);
            resumen.append(dato);
        }
        contenedor.append(resumen);

        const agregarEtapa = (titulo, lista, totalEtapa) => {
            const bloque = document.createElement('section');
            bloque.className = 'etapa-obra';
            const cabeceraEtapa = document.createElement('h4');
            cabeceraEtapa.textContent = `${titulo} · ${dinero(totalEtapa)}`;
            bloque.append(cabeceraEtapa);
            if (lista.length) {
                const ol = document.createElement('ol');
                lista.forEach(t => {
                    const item = document.createElement('li');
                    item.textContent = `${t.nombre} (${dinero(t.costo)})`;
                    ol.append(item);
                });
                bloque.append(ol);
            } else {
                const aviso = document.createElement('p');
                aviso.textContent = 'No hay trabajos completos que puedan pagarse con este importe. Considera aumentar el presupuesto o revisar partidas.';
                bloque.append(aviso);
            }
            contenedor.append(bloque);
        };
        agregarEtapa('Etapa 1 · Dentro del presupuesto', primeraEtapa, invertido);
        if (segundaEtapa.length) agregarEtapa('Etapa 2 · Por financiar', segundaEtapa, ultimoPlan.pendiente);
        const advertencia = document.createElement('p');
        advertencia.className = 'nota-etapas';
        advertencia.textContent = 'Distribución orientativa según las prioridades y el orden de ejecución de los trabajos.';
        contenedor.append(advertencia);
        $('btn-copiar-plan').disabled = false;
    }

    function actualizar(pintarCampos = true) {
        const calculo = datosCalculo();
        const consolidado = obtenerConsolidado(calculo);
        ultimoCalculo = { ...calculo, consolidado };

        actualizarCamposOpcionales();
        actualizarMedidas(calculo.medidas);
        pintarAmbientesGuardados();

        if (pintarCampos) {
            pintarDesglose(calculo);
            pintarPrioridades(consolidado);
        } else {
            $('desglose-plan').querySelectorAll('[data-tarifa]').forEach(campo => {
                const fila = campo.closest('.fila-desglose');
                const valor = calculo.valores.find(t => t.id === campo.dataset.tarifa);
                if (fila && valor) fila.querySelector('.importe-desglose').textContent = valor.costo === null ? 'Pendiente' : dinero(valor.costo);
            });
        }

        pintarTotal(calculo, consolidado);
        pintarCronograma(consolidado);

        const btnAgregar = $('btn-agregar-ambiente');
        if (btnAgregar) {
            btnAgregar.disabled = !(calculo.valores.length > 0 && !calculo.falta.length && !calculo.medidas.problemas.length);
        }

        const area = leerNumero('area');
        const tieneGeneral = !consolidado.partidasTotales.length && area !== null && area > 0 && servicios.some(s => s.checked);
        $('btn-pasar-resumen').disabled = Boolean(
            (!consolidado.partidasTotales.length && !tieneGeneral)
            || (!consolidado.habitacionesGuardadas.length && (calculo.medidas.problemas.length || calculo.falta.length))
        );

        const btnProforma = $('btn-generar-proforma');
        if (btnProforma) {
            btnProforma.disabled = !(consolidado.partidasTotales.length > 0 || tieneGeneral);
        }

        planificar(calculo, consolidado);
        if (!restaurandoBorrador) programarGuardadoBorrador();
    }

    function resumenCalculadora() {
        if (!ultimoCalculo) return '';
        const { consolidado } = ultimoCalculo;
        const nombreAcabado = nivelesAcabado[nivelAcabadoActual]?.nombre || 'Estándar';

        if (!consolidado.partidasTotales.length) {
            const elegidos = servicios.filter(s => s.checked).map(s => s.value);
            const area = leerNumero('area');
            return elegidos.length && area > 0
                ? `Estimado referencial (${$('monto-estimado').textContent}, acabado ${nombreAcabado}) para ${elegidos.join(', ')} en ${decimal(area)} m². Sujeto a evaluación técnica.`
                : '';
        }

        const bloques = [];
        consolidado.habitacionesGuardadas.forEach(amb => {
            const ac = nivelesAcabado[amb.acabado]?.nombre || 'Estándar';
            bloques.push(`▸ ${amb.ambiente} (${amb.resumenMedidas} · Acabado ${ac}):`);
            amb.valores.forEach(t => {
                bloques.push(`  • ${t.nombreBase || t.nombre}: ${decimal(t.cantidad)} ${t.unidad} × ${dinero(t.tarifa)} = ${dinero(t.costo)}`);
            });
            bloques.push(`  Subtotal ${amb.ambiente}: ${dinero(amb.subtotal)}`);
        });

        if (consolidado.actualCompleto) {
            const c = ultimoCalculo;
            const med = c.medidas.piso ? `${decimal(c.medidas.piso)} m²` : 'según cantidades';
            bloques.push(`▸ ${c.ambienteActual} (${med} · Acabado ${nombreAcabado}):`);
            c.valores.forEach(t => {
                bloques.push(`  • ${t.nombreBase}: ${decimal(t.cantidad)} ${t.unidad} × ${dinero(t.tarifa)} = ${dinero(t.costo)}`);
            });
            if (consolidado.habitacionesGuardadas.length) bloques.push(`  Subtotal ${c.ambienteActual}: ${dinero(c.subtotal)}`);
        }

        bloques.push(`Total estimado web: ${dinero(consolidado.totalConsolidado)}.`);
        if (ultimoCronograma) {
            bloques.push(`Plazo referencial: ~${ultimoCronograma.diasTotales} días hábiles (${ultimoCronograma.semanas} semana${ultimoCronograma.semanas === 1 ? '' : 's'} aprox.).`);
        }
        bloques.push('Importes orientativos con tarifas editables; requieren evaluación técnica.');
        return bloques.join('\n');
    }

    function resumenCronograma() {
        if (!ultimoCronograma) return '';
        const lineas = [
            `Duración estimada total: ${ultimoCronograma.diasTotales} días hábiles (~${ultimoCronograma.semanas} semana${ultimoCronograma.semanas === 1 ? '' : 's'}).`,
            ...ultimoCronograma.barras.map(b => `• ${b.nombre}: Días ${b.inicio + 1}–${b.fin} (${b.duracion} día${b.duracion === 1 ? '' : 's'})`)
        ];
        return lineas.join('\n');
    }

    function resumenPresupuesto() {
        if (!ultimoPlan) return '';
        const datos = ultimoPlan;
        return [
            `Presupuesto primera etapa: ${dinero(datos.presupuesto)}.`,
            `Etapa 1 (${dinero(datos.invertido)}): ${datos.primeraEtapa.length ? datos.primeraEtapa.map(t => t.nombre).join('; ') : 'Sin partidas completas financiables'}.`,
            `Etapa 2 (${dinero(datos.pendiente)}): ${datos.segundaEtapa.length ? datos.segundaEtapa.map(t => t.nombre).join('; ') : 'No se requieren trabajos adicionales'}.`,
            `Saldo de etapa 1: ${dinero(Math.max(0, datos.presupuesto - datos.invertido))}.`
        ].join('\n');
    }

    function añadirResumen(marcador, contenido) {
        if (!contenido) return;
        const campo = $('detalle');
        const inicio = `[INICIO ${marcador}]`;
        const fin = `[FIN ${marcador}]`;
        const anterior = campo.value;
        const desde = anterior.indexOf(inicio);
        const hasta = anterior.indexOf(fin, desde);
        if (desde >= 0 && hasta >= 0) campo.value = `${anterior.slice(0, desde)}${anterior.slice(hasta + fin.length)}`.trim();
        campo.value = [campo.value.trim(), `${inicio}\n${contenido}\n${fin}`].filter(Boolean).join('\n\n');
        campo.focus();
        programarGuardadoBorrador();
    }

    /* ----- Proforma Imprimible / PDF ----- */
    function codigoProforma() {
        const valores = new Uint8Array(3);
        if (window.crypto?.getRandomValues) window.crypto.getRandomValues(valores);
        else valores.forEach((_, i) => { valores[i] = Math.floor(Math.random() * 256); });
        return `PRO-${new Date().getFullYear()}-${Array.from(valores, n => n.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
    }

    function generarProforma() {
        const vista = $('proforma-constancia');
        if (!vista || !ultimoCalculo) return;
        const { consolidado } = ultimoCalculo;
        const codigo = codigoProforma();
        const fecha = new Date().toLocaleDateString('es-PE', { day: '2-digit', month: 'long', year: 'numeric' });
        const tipoSelect = $('tipo-espacio');
        const inmueble = tipoSelect ? tipoSelect.options[tipoSelect.selectedIndex].text : 'Por definir';

        $('proforma-codigo').textContent = codigo;
        $('proforma-fecha').textContent = `Emitida el ${fecha}`;
        $('proforma-cliente').textContent = $('nombre').value.trim() || 'Por definir';
        $('proforma-contacto').textContent = [$('telefono').value.trim(), $('correo').value.trim()].filter(Boolean).join(' · ') || 'Por definir';
        $('proforma-ubicacion').textContent = $('distrito').value.trim() || 'Lima Metropolitana';
        $('proforma-inmueble').textContent = inmueble;
        $('proforma-acabado').textContent = nivelesAcabado[nivelAcabadoActual]?.nombre || 'Estándar';
        $('proforma-plazo').textContent = ultimoCronograma
            ? `${ultimoCronograma.diasTotales} días hábiles (~${ultimoCronograma.semanas} semana${ultimoCronograma.semanas === 1 ? '' : 's'})`
            : 'Según evaluación técnica';

        const tbody = $('proforma-filas');
        tbody.replaceChildren();
        const textoLineas = [
            'PROFORMA PRELIMINAR - MV ARQUITECTURA, DISEÑO Y CONSTRUCCIÓN',
            `Código: ${codigo} | Fecha: ${fecha}`,
            `Cliente: ${$('proforma-cliente').textContent} | Ubicación: ${$('proforma-ubicacion').textContent}`,
            `Inmueble: ${inmueble} | Nivel de acabado: ${$('proforma-acabado').textContent}`,
            ''
        ];

        let totalFinal = 0;
        if (consolidado.partidasTotales.length) {
            consolidado.partidasTotales.forEach(p => {
                const tr = document.createElement('tr');
                const td1 = document.createElement('td');
                td1.textContent = p.nombre;
                const td2 = document.createElement('td');
                td2.textContent = `${decimal(p.cantidad)} ${p.unidad}`;
                const td3 = document.createElement('td');
                td3.textContent = dinero(p.tarifa);
                const td4 = document.createElement('td');
                td4.textContent = dinero(p.costo);
                tr.append(td1, td2, td3, td4);
                tbody.append(tr);
                textoLineas.push(`• ${p.nombre}: ${decimal(p.cantidad)} ${p.unidad} × ${dinero(p.tarifa)} = ${dinero(p.costo)}`);
            });
            totalFinal = consolidado.totalConsolidado;
        } else {
            const area = leerNumero('area') || 0;
            const factor = nivelesAcabado[nivelAcabadoActual]?.factor || 1;
            servicios.filter(s => s.checked).forEach(s => {
                const tarifa = redondear((tarifasGenerales[s.value] || 0) * factor);
                const importe = redondear(tarifa * area);
                totalFinal = redondear(totalFinal + importe);
                const tr = document.createElement('tr');
                const td1 = document.createElement('td');
                td1.textContent = `${s.value} (estimado general)`;
                const td2 = document.createElement('td');
                td2.textContent = `${decimal(area)} m²`;
                const td3 = document.createElement('td');
                td3.textContent = dinero(tarifa);
                const td4 = document.createElement('td');
                td4.textContent = dinero(importe);
                tr.append(td1, td2, td3, td4);
                tbody.append(tr);
                textoLineas.push(`• ${s.value}: ${decimal(area)} m² × ${dinero(tarifa)} = ${dinero(importe)}`);
            });
        }

        $('proforma-total').textContent = dinero(totalFinal);
        textoLineas.push('', `TOTAL REFERENCIAL: ${dinero(totalFinal)}`, `Plazo aproximado: ${$('proforma-plazo').textContent}`, 'Validez referencial: 15 días calendario. Sujeto a visita técnica.');
        textoProformaActual = textoLineas.join('\n');

        vista.hidden = false;
        vista.scrollIntoView({ behavior: 'smooth', block: 'start' });
        vista.focus({ preventScroll: true });
    }

    /* ----- Guardado Automático de Borrador (localStorage) ----- */
    function guardarBorrador() {
        try {
            const datos = {
                guardadoEn: new Date().toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' }),
                campos: {
                    nombre: $('nombre')?.value || '',
                    telefono: $('telefono')?.value || '',
                    correo: $('correo')?.value || '',
                    distrito: $('distrito')?.value || '',
                    tipoEspacio: $('tipo-espacio')?.value || 'vivienda',
                    area: $('area')?.value || '',
                    detalle: $('detalle')?.value || '',
                    ambiente: $('ambiente-plan')?.value || 'Baño',
                    largo: $('largo-plan')?.value || '',
                    ancho: $('ancho-plan')?.value || '',
                    alto: $('alto-plan')?.value || '2.40',
                    vanos: $('vanos-plan')?.value || '0',
                    humedad: $('humedad-plan')?.value || '',
                    puntos: $('puntos-plan')?.value || '',
                    luces: $('luces-plan')?.value || '',
                    muebles: $('muebles-plan')?.value || '',
                    presupuesto: $('presupuesto-maximo')?.value || ''
                },
                servicios: servicios.filter(s => s.checked).map(s => s.value),
                seleccionados: [...seleccionados],
                nivelAcabadoActual,
                tarifasPersonalizadas,
                tarifas: { ...tarifas },
                prioridades: { ...prioridades },
                ambientesGuardados
            };
            const hayDatos = Boolean(
                datos.campos.nombre || datos.campos.telefono || datos.campos.correo || datos.campos.distrito
                || datos.campos.area || datos.campos.detalle || datos.campos.largo || datos.campos.ancho
                || datos.servicios.length || datos.seleccionados.length || datos.ambientesGuardados.length
            );
            const barra = $('barra-borrador');
            const estado = $('estado-borrador');
            if (!hayDatos) {
                localStorage.removeItem(CLAVE_BORRADOR);
                if (barra) barra.hidden = true;
                return;
            }
            localStorage.setItem(CLAVE_BORRADOR, JSON.stringify(datos));
            if (barra && estado) {
                estado.textContent = `Borrador guardado automáticamente (${datos.guardadoEn}). Puedes volver más tarde sin perder tu avance.`;
                barra.hidden = false;
            }
        } catch { /* almacenamiento no disponible */ }
    }

    function programarGuardadoBorrador() {
        clearTimeout(timerBorrador);
        timerBorrador = setTimeout(guardarBorrador, 350);
    }

    function restaurarBorrador() {
        try {
            const raw = localStorage.getItem(CLAVE_BORRADOR);
            if (!raw) return false;
            const datos = JSON.parse(raw);
            if (!datos || !datos.campos) return false;
            restaurandoBorrador = true;
            const mapa = {
                nombre: 'nombre', telefono: 'telefono', correo: 'correo', distrito: 'distrito',
                tipoEspacio: 'tipo-espacio', area: 'area', detalle: 'detalle', ambiente: 'ambiente-plan',
                largo: 'largo-plan', ancho: 'ancho-plan', alto: 'alto-plan', vanos: 'vanos-plan',
                humedad: 'humedad-plan', puntos: 'puntos-plan', luces: 'luces-plan', muebles: 'muebles-plan',
                presupuesto: 'presupuesto-maximo'
            };
            Object.entries(mapa).forEach(([clave, id]) => {
                if ($(id) && datos.campos[clave] !== undefined) $(id).value = datos.campos[clave];
            });
            if (Array.isArray(datos.servicios)) {
                servicios.forEach(cb => { cb.checked = datos.servicios.includes(cb.value); });
            }
            seleccionados.clear();
            if (Array.isArray(datos.seleccionados)) datos.seleccionados.forEach(id => seleccionados.add(id));
            sincronizarCheckboxesTrabajos();
            if (datos.tarifas) Object.assign(tarifas, datos.tarifas);
            if (datos.prioridades) Object.assign(prioridades, datos.prioridades);
            tarifasPersonalizadas = Boolean(datos.tarifasPersonalizadas);
            aplicarFactorAcabado(datos.nivelAcabadoActual || 'estandar', true);
            if (Array.isArray(datos.ambientesGuardados)) ambientesGuardados = datos.ambientesGuardados;

            const barra = $('barra-borrador');
            const estado = $('estado-borrador');
            if (barra && estado) {
                estado.textContent = `Se restauró tu último borrador guardado (${datos.guardadoEn || 'reciente'}).`;
                barra.hidden = false;
            }
            restaurandoBorrador = false;
            return true;
        } catch {
            restaurandoBorrador = false;
            return false;
        }
    }

    function limpiarBorradorCompleto() {
        try { localStorage.removeItem(CLAVE_BORRADOR); } catch {}
        restaurandoBorrador = true;
        formulario.reset();
        servicios.forEach(s => { s.checked = false; });
        ambientesGuardados = [];
        indiceEdicion = -1;
        limpiarEditorAmbienteActual();
        if ($('alto-plan')) $('alto-plan').value = '2.40';
        if ($('vanos-plan')) $('vanos-plan').value = '0';
        if ($('presupuesto-maximo')) $('presupuesto-maximo').value = '';
        aplicarFactorAcabado('estandar', false);
        if ($('barra-borrador')) $('barra-borrador').hidden = true;
        if ($('proforma-constancia')) $('proforma-constancia').hidden = true;
        restaurandoBorrador = false;
        actualizar();
    }

    function aplicarParametrosURL() {
        const params = new URLSearchParams(window.location.search);
        const unServicio = params.get('servicio');
        const variosServicios = params.get('servicios');
        const areaParam = params.get('area');
        const inmuebleParam = params.get('inmueble');
        const acabadoParam = params.get('acabado');
        const notaParam = params.get('nota');

        let huboParametros = false;
        if (unServicio || variosServicios) {
            const lista = [
                ...(unServicio ? [unServicio] : []),
                ...(variosServicios ? variosServicios.split(',') : [])
            ].map(normalizar);
            servicios.forEach(cb => {
                cb.checked = lista.includes(normalizar(cb.value));
            });
            huboParametros = true;
        }
        if (areaParam && Number(areaParam) > 0 && $('area')) {
            $('area').value = String(Number(areaParam));
            huboParametros = true;
        }
        if (inmuebleParam && $('tipo-espacio')) {
            const existe = [...$('tipo-espacio').options].some(o => o.value === inmuebleParam);
            if (existe) {
                $('tipo-espacio').value = inmuebleParam;
                huboParametros = true;
            }
        }
        if (acabadoParam && nivelesAcabado[acabadoParam]) {
            aplicarFactorAcabado(acabadoParam, false);
            huboParametros = true;
        }
        if (notaParam && $('detalle')) {
            const actual = $('detalle').value.trim();
            if (!actual || actual.startsWith('Resultado del asistente:')) {
                $('detalle').value = notaParam;
            }
            huboParametros = true;
        }
        return huboParametros;
    }

    // Inicialización del Cotizador
    crearTrabajos();
    restaurarBorrador();
    aplicarParametrosURL();

    document.querySelectorAll('[data-acabado]').forEach(btn => {
        btn.addEventListener('click', () => {
            aplicarFactorAcabado(btn.dataset.acabado, false);
            actualizar();
        });
    });

    $('btn-restablecer-tarifas')?.addEventListener('click', () => {
        aplicarFactorAcabado(nivelAcabadoActual, false);
        actualizar();
    });

    $('btn-agregar-ambiente')?.addEventListener('click', guardarAmbienteActual);
    $('btn-limpiar-borrador')?.addEventListener('click', limpiarBorradorCompleto);

    ['nombre', 'telefono', 'correo', 'distrito', 'tipo-espacio', 'detalle'].forEach(id => {
        $(id)?.addEventListener('input', programarGuardadoBorrador);
        $(id)?.addEventListener('change', programarGuardadoBorrador);
    });

    ['area', 'largo-plan', 'ancho-plan', 'alto-plan', 'vanos-plan', 'humedad-plan', 'puntos-plan', 'luces-plan', 'muebles-plan'].forEach(id => {
        $(id)?.addEventListener('input', () => actualizar());
    });
    $('ambiente-plan')?.addEventListener('change', () => actualizar());
    servicios.forEach(campo => campo.addEventListener('change', () => actualizar()));
    $('presupuesto-maximo')?.addEventListener('input', () => {
        if (ultimoCalculo) planificar(ultimoCalculo, ultimoCalculo.consolidado);
        programarGuardadoBorrador();
    });

    $('desglose-plan')?.addEventListener('input', evento => {
        const input = evento.target.closest('[data-tarifa]');
        if (!input) return;
        const tarifa = Number(input.value);
        if (!Number.isFinite(tarifa) || tarifa < 0 || tarifa > 10000000) return;
        tarifas[input.dataset.tarifa] = tarifa;
        tarifasPersonalizadas = true;
        const btnReset = $('btn-restablecer-tarifas');
        if (btnReset) btnReset.hidden = false;
        actualizar(false);
    });

    $('prioridades-trabajos')?.addEventListener('change', evento => {
        const select = evento.target.closest('[data-prioridad]');
        if (!select) return;
        prioridades[select.dataset.prioridad] = Number(select.value);
        if (ultimoCalculo) planificar(ultimoCalculo, ultimoCalculo.consolidado);
        programarGuardadoBorrador();
    });

    $('btn-pasar-resumen')?.addEventListener('click', () => añadirResumen('DESGLOSE REMODELACIÓN', resumenCalculadora()));
    $('btn-copiar-cronograma')?.addEventListener('click', () => añadirResumen('CRONOGRAMA ESTIMADO', resumenCronograma()));
    $('btn-copiar-plan')?.addEventListener('click', () => añadirResumen('PRESUPUESTO POR ETAPAS', resumenPresupuesto()));
    $('btn-generar-proforma')?.addEventListener('click', generarProforma);
    $('proforma-imprimir')?.addEventListener('click', () => window.print());
    $('proforma-cerrar')?.addEventListener('click', () => {
        if ($('proforma-constancia')) $('proforma-constancia').hidden = true;
    });
    $('proforma-copiar')?.addEventListener('click', async () => {
        if (!textoProformaActual) return;
        let copiado = false;
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(textoProformaActual);
                copiado = true;
            }
        } catch {}
        if (!copiado) {
            const ta = document.createElement('textarea');
            ta.value = textoProformaActual;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.append(ta);
            ta.select();
            copiado = typeof document.execCommand === 'function' && document.execCommand('copy');
            ta.remove();
        }
        const aviso = $('proforma-aviso');
        if (aviso) aviso.textContent = copiado ? 'Resumen de proforma copiado al portapapeles.' : 'No se pudo copiar automáticamente; usa Imprimir / Guardar PDF.';
    });

    actualizar();

    formulario.addEventListener('submit', evento => {
        evento.preventDefault();
        if (!formulario.reportValidity()) return;
        const nombre = $('nombre').value.trim();
        const telefono = $('telefono').value.trim();
        const correo = $('correo').value.trim();
        const distrito = $('distrito').value.trim();
        const tipo = $('tipo-espacio');
        const tipoInmueble = tipo.options[tipo.selectedIndex].text;
        const area = $('area').value.trim() || (ultimoCalculo.medidas.dimensionesValidas ? decimal(ultimoCalculo.medidas.piso) : '');
        const detalle = $('detalle').value.trim();
        const marcados = servicios.filter(s => s.checked).map(s => s.value);
        const listaServicios = marcados.length ? marcados.join(', ') : 'Por definir en evaluación';
        const rango = $('monto-estimado').textContent;
        const tieneDesglose = detalle.includes('[INICIO DESGLOSE REMODELACIÓN]');
        const tieneEtapas = detalle.includes('[INICIO PRESUPUESTO POR ETAPAS]');
        const tieneCrono = detalle.includes('[INICIO CRONOGRAMA ESTIMADO]');

        let mensaje = '*SOLICITUD DE COTIZACIÓN - MV ARQUITECTURA*\n\n';
        mensaje += `• *Cliente:* ${nombre}\n• *Teléfono:* ${telefono}\n• *Correo:* ${correo}\n• *Ubicación:* ${distrito}\n• *Inmueble:* ${tipoInmueble}\n• *Nivel de acabado:* ${nivelesAcabado[nivelAcabadoActual]?.nombre || 'Estándar'}\n`;
        if (area) mensaje += `• *Área aprox.:* ${area} m²\n`;
        mensaje += `• *Servicios:* ${listaServicios}\n`;
        const calculoValido = ultimoCalculo.consolidado.partidasTotales.length > 0 || (!ultimoCalculo.medidas.problemas.length && !ultimoCalculo.falta.length);
        if (rango.startsWith('S/') && calculoValido) mensaje += `• *Importe referencial:* ${rango}\n`;
        if (ultimoCronograma) mensaje += `• *Plazo estimado:* ~${ultimoCronograma.diasTotales} días hábiles (${ultimoCronograma.semanas} sem. aprox.)\n`;
        mensaje += `\n*Detalle del proyecto:*\n${detalle}`;
        if (ultimoCalculo.consolidado.partidasTotales.length && !tieneDesglose) {
            mensaje += `\n\n*Desglose calculado:*\n${resumenCalculadora()}`;
        }
        if (ultimoCronograma && !tieneCrono) {
            mensaje += `\n\n*Cronograma referencial:*\n${resumenCronograma()}`;
        }
        if (ultimoPlan && !tieneEtapas) {
            mensaje += `\n\n*Presupuesto por etapas:*\n${resumenPresupuesto()}`;
        }
        const url = `https://wa.me/51970534919?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        const confirmacion = $('mensaje-envio');
        if (confirmacion) {
            confirmacion.textContent = 'Se solicitó abrir WhatsApp con el resumen completo. Comprueba la nueva pestaña y confirma allí el envío; también puedes descargar tu proforma en PDF.';
            confirmacion.style.display = 'block';
        }
    });
})();
