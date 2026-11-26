(() => {
    'use strict';

    const dinero = valor => `S/ ${Number(valor).toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const decimal = (valor, digitos = 2) => Number(valor).toLocaleString('es-PE', { maximumFractionDigits: digitos });
    const normalizar = texto => String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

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
        const seVeContacto = contactoInicio && contactoInicio.getBoundingClientRect().top <= innerHeight * .55
            && contactoInicio.getBoundingClientRect().bottom > (cabecera?.offsetHeight || 0);
        const paginaActual = seVeContacto ? 'contacto.html' : nombrePagina;
        enlacesMenu.forEach(enlace => {
            const destino = new URL(enlace.getAttribute('href'), location.href);
            const nombreDestino = destino.pathname.split('/').pop() || 'index.html';
            const esContacto = enlace.textContent.trim() === 'Contacto';
            const coincide = paginaActual === 'contacto.html' ? esContacto : nombreDestino === paginaActual && !esContacto;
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
        { titulo: 'Servicios', tipo: 'Sección', detalle: 'Especialidades de remodelación y construcción.', palabras: 'servicios que ofrecemos trabajos', url: 'servicios.html' },
        { titulo: 'Nosotros', tipo: 'Sección', detalle: 'Conoce nuestro equipo y compromisos.', palabras: 'empresa nosotros mision equipo', url: 'nosotros.html' },
        { titulo: 'Proceso de trabajo', tipo: 'Sección', detalle: 'Visita técnica, ejecución y entrega.', palabras: 'proceso etapas metodologia visitas supervision', url: 'proceso.html' },
        { titulo: 'Cotización', tipo: 'Sección', detalle: 'Solicita un presupuesto personalizado por WhatsApp.', palabras: 'cotizar solicitar precio formulario whatsapp', url: 'cotizacion.html#formulario-cotizacion' },
        { titulo: 'Nuestros proyectos', tipo: 'Sección', detalle: 'Portafolio de obras y acabados.', palabras: 'proyectos galeria portafolio fotos ejemplos', url: 'index.html#proyectos' },
        { titulo: 'Contacto', tipo: 'Sección', detalle: 'Teléfono, ubicación, correo y WhatsApp.', palabras: 'contacto direccion ubicacion horario telefono', url: 'index.html#contacto' },
        { titulo: 'Libro de Reclamaciones', tipo: 'Trámite', detalle: 'Prepara una hoja de reclamo o queja para descargar y enviar.', palabras: 'reclamar reclamaciones queja reclamo consumidor incidencia libro atencion', url: 'reclamaciones.html' },
        { titulo: 'Formulario de contacto', tipo: 'Herramienta', detalle: 'Envíanos una consulta.', palabras: 'mensaje consulta escribir correo', url: 'contacto.html#formulario-contacto' },
        { titulo: 'Calculadora de remodelación', tipo: 'Herramienta', detalle: 'Calcula áreas, materiales, partidas y costos.', palabras: 'calculadora calcular medidas m2 metros pintura ceramicos presupuesto estimador', url: 'cotizacion.html#planificador-remodelacion' },
        { titulo: 'Presupuesto por prioridades', tipo: 'Herramienta', detalle: 'Organiza los trabajos según cuánto puedes invertir.', palabras: 'prioridades presupuesto etapas dinero fases ahorrar planificador', url: 'cotizacion.html#plan-presupuesto' },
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
                sugerencias = ['Calculadora de remodelación', 'Presupuesto por prioridades', 'Libro de Reclamaciones', 'Servicios', 'Cotización'].map(titulo => indice.find(item => item.titulo === titulo));
            } else {
                const palabras = consulta.split(' ');
                sugerencias = indice.map(item => {
                    const titulo = normalizar(item.titulo);
                    const texto = normalizar(`${item.titulo} ${item.detalle} ${item.palabras} ${item.tipo}`);
                    const coincide = palabras.every(p => texto.includes(p));
                    const puntuacion = (titulo === consulta ? 50 : 0) + (titulo.startsWith(consulta) ? 25 : 0) + (titulo.includes(consulta) ? 12 : 0) + palabras.filter(p => titulo.includes(p)).length * 4;
                    return { ...item, coincide, puntuacion };
                }).filter(item => item.coincide).sort((a, b) => b.puntuacion - a.puntuacion).slice(0, 7);
            }
            activo = -1;
            resultados.replaceChildren();
            if (!sugerencias.length) {
                const sinResultados = document.createElement('p');
                sinResultados.className = 'busqueda-vacia';
                sinResultados.textContent = 'No encontramos coincidencias. Prueba con «pintura», «cocina» o «presupuesto».';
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

    const formulario = document.getElementById('form-cotizacion');
    if (!formulario) return;

    const $ = id => document.getElementById(id);
    const servicios = [...document.querySelectorAll('input[name="servicios"]')];
    const trabajos = [
        { id: 'retiro', nombre: 'Retiro de piso existente', unidad: 'm²', base: 'piso', tarifa: 38, prioridad: 2, categoria: 'Albañilería y Obra Civil' },
        { id: 'base', nombre: 'Preparación y nivelación de base', unidad: 'm²', base: 'piso', tarifa: 45, prioridad: 1, automatico: true, categoria: 'Albañilería y Obra Civil' },
        { id: 'impermeabilizacion', nombre: 'Impermeabilización de superficie', unidad: 'm²', base: 'piso', tarifa: 70, prioridad: 1, categoria: 'Pintura y Acabados' },
        { id: 'piso', nombre: 'Colocación de cerámico o porcelanato', unidad: 'm²', base: 'piso', tarifa: 155, prioridad: 2, categoria: 'Albañilería y Obra Civil' },
        { id: 'humedad', nombre: 'Tratamiento previo de humedad', unidad: 'm²', base: 'humedad', tarifa: 85, prioridad: 1, categoria: 'Pintura y Acabados' },
        { id: 'pintura', nombre: 'Pintura de paredes (2 manos)', unidad: 'm²', base: 'pared', tarifa: 32, prioridad: 2, categoria: 'Pintura y Acabados' },
        { id: 'electricidad', nombre: 'Instalación de puntos eléctricos', unidad: 'punto', base: 'puntos', tarifa: 180, prioridad: 1, categoria: 'Electricidad e Iluminación' },
        { id: 'luces', nombre: 'Instalación de luminarias LED', unidad: 'unidad', base: 'luces', tarifa: 135, prioridad: 3, categoria: 'Electricidad e Iluminación' },
        { id: 'muebles', nombre: 'Muebles a medida', unidad: 'metro lineal', base: 'muebles', tarifa: 950, prioridad: 3, categoria: 'Carpintería' }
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
    const tarifas = Object.fromEntries(trabajos.map(t => [t.id, t.tarifa]));
    const prioridades = Object.fromEntries(trabajos.map(t => [t.id, t.prioridad]));
    let ultimoCalculo = null;
    let ultimoPlan = null;

    function leerNumero(id) {
        const campo = $(id);
        if (!campo || campo.value.trim() === '') return null;
        const valor = Number(campo.value);
        return Number.isFinite(valor) ? valor : null;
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
        return { largo, ancho, piso, pared, vanos, humedad: valorSeguro(humedad), puntos: valorSeguro(puntos), luces: valorSeguro(luces), muebles: valorSeguro(muebles), problemas, dimensionesValidas };
    }

    function seleccionEfectiva() {
        const ids = new Set(seleccionados);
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

    function crearTrabajos() {
        const contenedor = $('lista-trabajos');
        trabajos.filter(t => !t.automatico).forEach(trabajo => {
            const etiqueta = document.createElement('label');
            etiqueta.className = 'tarjeta-trabajo';
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.value = trabajo.id;
            checkbox.setAttribute('aria-label', trabajo.nombre);
            const texto = document.createElement('span');
            const nombre = document.createElement('strong');
            const etiquetas = { retiro: 'Retirar piso', impermeabilizacion: 'Impermeabilizar', piso: 'Colocar piso', humedad: 'Tratar humedad', pintura: 'Pintar paredes', electricidad: 'Puntos eléctricos', luces: 'Luminarias LED', muebles: 'Muebles a medida' };
            nombre.textContent = etiquetas[trabajo.id] || trabajo.nombre;
            texto.append(nombre);
            etiqueta.append(checkbox, texto);
            contenedor.append(etiqueta);
            checkbox.addEventListener('change', () => {
                if (checkbox.checked) {
                    seleccionados.add(trabajo.id);
                    const categoria = servicios.find(s => s.value === trabajo.categoria);
                    if (categoria) categoria.checked = true;
                } else seleccionados.delete(trabajo.id);
                etiqueta.classList.toggle('seleccionado', checkbox.checked);
                actualizar();
            });
        });
    }

    function datosCalculo() {
        const medidas = dimensiones();
        const ids = seleccionEfectiva();
        const valores = ids.map(trabajo => {
            let cantidad = medidas[trabajo.base];
            if (cantidad !== null && cantidad <= 0) cantidad = null;
            if (trabajo.base === 'humedad' && medidas.pared !== null && cantidad > medidas.pared) cantidad = null;
            return { ...trabajo, cantidad, tarifa: tarifas[trabajo.id], costo: cantidad === null ? null : cantidad * tarifas[trabajo.id] };
        });
        const falta = valores.filter(v => v.costo === null);
        return { medidas, valores, falta, subtotal: valores.reduce((suma, v) => suma + (v.costo || 0), 0) };
    }

    function reemplazarContenido(nodo, mensaje, clase = '') {
        const elemento = document.createElement('p');
        elemento.textContent = mensaje;
        elemento.className = clase;
        nodo.replaceChildren(elemento);
    }

    function actualizarMedidas(medidas) {
        let texto = seleccionados.size && [...seleccionados].every(id => ['electricidad', 'luces', 'muebles'].includes(id)) ? 'Completa las cantidades de los trabajos elegidos.' : 'Ingresa largo y ancho para calcular el área.';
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

    function pintarDesglose(calculo) {
        const contenedor = $('desglose-plan');
        contenedor.replaceChildren();
        if (!calculo.valores.length) {
            reemplazarContenido(contenedor, 'Marca los trabajos para ver un cálculo desglosado y ajustar cada tarifa.');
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

    function pintarTotal(calculo) {
        const total = $('monto-estimado');
        const descripcion = $('detalle-estimado');
        const etiqueta = $('etiqueta-monto');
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
            etiqueta.textContent = pendientes ? 'Subtotal parcial' : 'Importe de referencia';
            descripcion.textContent = pendientes
                ? `Completa los datos de ${calculo.falta.map(t => t.nombre.toLowerCase()).join(', ')} para obtener el total.`
                : `${calculo.valores.length} partida${calculo.valores.length === 1 ? '' : 's'} incluida${calculo.valores.length === 1 ? '' : 's'} en el cálculo.`;
            return;
        }
        const area = leerNumero('area');
        const elegidos = servicios.filter(s => s.checked);
        if (area !== null && area > 0 && elegidos.length) {
            const subtotal = elegidos.reduce((suma, s) => suma + (tarifasGenerales[s.value] || 0) * area, 0);
            total.textContent = dinero(subtotal);
            etiqueta.textContent = 'Estimación general';
            descripcion.textContent = 'Referencia rápida basada en el área. Selecciona trabajos para precisar el cálculo.';
        } else {
            total.textContent = '—';
            etiqueta.textContent = 'Importe de referencia';
            descripcion.textContent = 'Selecciona los trabajos e indica las medidas.';
        }
    }

    function pintarPrioridades(calculo) {
        const lista = $('prioridades-trabajos');
        lista.replaceChildren();
        if (!calculo.valores.length) {
            reemplazarContenido(lista, 'Los trabajos que selecciones arriba aparecerán aquí para que indiques su prioridad.');
            return;
        }
        calculo.valores.forEach(trabajo => {
            const fila = document.createElement('div');
            fila.className = 'fila-prioridad';
            const titulo = document.createElement('span');
            titulo.textContent = trabajo.nombre;
            const etiqueta = document.createElement('label');
            etiqueta.textContent = 'Prioridad: ';
            const select = document.createElement('select');
            select.dataset.prioridad = trabajo.id;
            select.setAttribute('aria-label', `Prioridad de ${trabajo.nombre}`);
            [[1, 'Alta'], [2, 'Media'], [3, 'Baja']].forEach(([valor, texto]) => {
                const opcion = document.createElement('option');
                opcion.value = String(valor);
                opcion.textContent = texto;
                select.append(opcion);
            });
            select.value = String(prioridades[trabajo.id]);
            etiqueta.append(select);
            fila.append(titulo, etiqueta);
            lista.append(fila);
        });
    }

    function planificar(calculo) {
        const presupuesto = leerNumero('presupuesto-maximo');
        const contenedor = $('resultado-presupuesto');
        $('btn-copiar-plan').disabled = true;
        ultimoPlan = null;
        if (!calculo.valores.length) {
            reemplazarContenido(contenedor, 'Selecciona trabajos en la calculadora para organizar sus prioridades.');
            return;
        }
        if (calculo.falta.length || calculo.medidas.problemas.length) {
            reemplazarContenido(contenedor, 'Completa las medidas y cantidades pendientes antes de generar un plan fiable para todas las partidas.', 'mensaje-pendiente');
            return;
        }
        if (presupuesto === null || presupuesto <= 0 || presupuesto > 10000000) {
            reemplazarContenido(contenedor, 'Indica cuánto puedes invertir en la primera etapa para calcular qué trabajos caben.', 'mensaje-pendiente');
            return;
        }
        const ids = new Set(calculo.valores.map(v => v.id));
        let pendientes = [...calculo.valores];
        const primeraEtapa = [];
        let invertido = 0;
        while (pendientes.length) {
            const finalizados = new Set(primeraEtapa.map(v => v.id));
            const candidatos = pendientes.filter(v => obtenerDependencias(v.id, ids).every(dep => finalizados.has(dep)))
                .sort((a, b) => prioridades[a.id] - prioridades[b.id] || trabajos.findIndex(t => t.id === a.id) - trabajos.findIndex(t => t.id === b.id));
            const elegido = candidatos.find(v => invertido + v.costo <= presupuesto + 0.0001);
            if (!elegido) break;
            primeraEtapa.push(elegido);
            invertido += elegido.costo;
            pendientes = pendientes.filter(v => v.id !== elegido.id);
        }
        const segundaEtapa = [];
        while (pendientes.length) {
            const finalizados = new Set([...primeraEtapa, ...segundaEtapa].map(t => t.id));
            const candidatos = pendientes.filter(v => obtenerDependencias(v.id, ids).every(dep => finalizados.has(dep)))
                .sort((a, b) => prioridades[a.id] - prioridades[b.id] || trabajos.findIndex(t => t.id === a.id) - trabajos.findIndex(t => t.id === b.id));
            const elegido = candidatos[0];
            if (!elegido) break;
            segundaEtapa.push(elegido);
            pendientes = pendientes.filter(v => v.id !== elegido.id);
        }
        ultimoPlan = { presupuesto, primeraEtapa, segundaEtapa, invertido, pendiente: segundaEtapa.reduce((s, v) => s + v.costo, 0) };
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
        const agregarEtapa = (titulo, lista, total) => {
            const bloque = document.createElement('section');
            bloque.className = 'etapa-obra';
            const cabeceraEtapa = document.createElement('h4');
            cabeceraEtapa.textContent = `${titulo} · ${dinero(total)}`;
            bloque.append(cabeceraEtapa);
            if (lista.length) {
                const ul = document.createElement('ol');
                lista.forEach(t => {
                    const item = document.createElement('li');
                    item.textContent = `${t.nombre} (${dinero(t.costo)})`;
                    ul.append(item);
                });
                bloque.append(ul);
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
        ultimoCalculo = calculo;
        actualizarCamposOpcionales();
        actualizarMedidas(calculo.medidas);
        if (pintarCampos) {
            pintarDesglose(calculo);
            pintarPrioridades(calculo);
        } else {
            $('desglose-plan').querySelectorAll('[data-tarifa]').forEach(campo => {
                const fila = campo.closest('.fila-desglose');
                const valor = calculo.valores.find(t => t.id === campo.dataset.tarifa);
                if (fila && valor) fila.querySelector('.importe-desglose').textContent = valor.costo === null ? 'Pendiente' : dinero(valor.costo);
            });
        }
        pintarTotal(calculo);
        const area = leerNumero('area');
        const tieneGeneral = !calculo.valores.length && area !== null && area > 0 && servicios.some(s => s.checked);
        $('btn-pasar-resumen').disabled = Boolean(calculo.medidas.problemas.length || calculo.falta.length || (!calculo.valores.length && !tieneGeneral));
        planificar(calculo);
    }

    function resumenCalculadora() {
        if (!ultimoCalculo) return '';
        const calculo = ultimoCalculo;
        if (!calculo.valores.length) {
            const elegidos = servicios.filter(s => s.checked).map(s => s.value);
            const area = leerNumero('area');
            return elegidos.length && area > 0 ? `Estimado referencial (${ $('monto-estimado').textContent }) para ${elegidos.join(', ')} en ${decimal(area)} m². Sujeto a evaluación técnica.` : '';
        }
        const cabeceraResumen = [`Ambiente: ${$('ambiente-plan').value}.`, calculo.medidas.piso ? `Superficie de piso: ${decimal(calculo.medidas.piso)} m².` : '', calculo.medidas.pared !== null ? `Paredes netas: ${decimal(calculo.medidas.pared)} m².` : ''].filter(Boolean);
        const lineas = calculo.valores.map(t => `• ${t.nombre}: ${t.cantidad === null ? 'medidas pendientes' : `${decimal(t.cantidad)} ${t.unidad} × ${dinero(t.tarifa)} = ${dinero(t.costo)}`}`);
        return [...cabeceraResumen, ...lineas, `Estimado web: ${$('monto-estimado').textContent}.`, 'Importes orientativos con tarifas editables; requieren evaluación técnica.'].join('\n');
    }

    function resumenPresupuesto() {
        if (!ultimoPlan) return '';
        const datos = ultimoPlan;
        return [`Presupuesto primera etapa: ${dinero(datos.presupuesto)}.`, `Etapa 1 (${dinero(datos.invertido)}): ${datos.primeraEtapa.length ? datos.primeraEtapa.map(t => t.nombre).join('; ') : 'Sin partidas completas financiables'}.`, `Etapa 2 (${dinero(datos.pendiente)}): ${datos.segundaEtapa.length ? datos.segundaEtapa.map(t => t.nombre).join('; ') : 'No se requieren trabajos adicionales'}.`, `Saldo de etapa 1: ${dinero(datos.presupuesto - datos.invertido)}.`].join('\n');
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
    }

    const preseleccion = new URLSearchParams(window.location.search).get('servicio');
    if (preseleccion) {
        const servicio = servicios.find(c => normalizar(c.value) === normalizar(preseleccion));
        if (servicio) servicio.checked = true;
    }
    crearTrabajos();
    ['area', 'largo-plan', 'ancho-plan', 'alto-plan', 'vanos-plan', 'humedad-plan', 'puntos-plan', 'luces-plan', 'muebles-plan'].forEach(id => $(id).addEventListener('input', () => actualizar()));
    $('ambiente-plan').addEventListener('change', () => actualizar());
    servicios.forEach(campo => campo.addEventListener('change', () => actualizar()));
    $('presupuesto-maximo').addEventListener('input', () => planificar(ultimoCalculo));
    $('desglose-plan').addEventListener('input', evento => {
        const input = evento.target.closest('[data-tarifa]');
        if (!input) return;
        const tarifa = Number(input.value);
        if (!Number.isFinite(tarifa) || tarifa < 0 || tarifa > 10000000) return;
        tarifas[input.dataset.tarifa] = tarifa;
        actualizar(false);
    });
    $('prioridades-trabajos').addEventListener('change', evento => {
        const select = evento.target.closest('[data-prioridad]');
        if (!select) return;
        prioridades[select.dataset.prioridad] = Number(select.value);
        planificar(ultimoCalculo);
    });
    $('btn-pasar-resumen').addEventListener('click', () => añadirResumen('DESGLOSE REMODELACIÓN', resumenCalculadora()));
    $('btn-copiar-plan').addEventListener('click', () => añadirResumen('PRESUPUESTO POR ETAPAS', resumenPresupuesto()));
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
        let mensaje = '*SOLICITUD DE COTIZACIÓN - MV ARQUITECTURA*\n\n';
        mensaje += `• *Cliente:* ${nombre}\n• *Teléfono:* ${telefono}\n• *Correo:* ${correo}\n• *Ubicación:* ${distrito}\n• *Inmueble:* ${tipoInmueble}\n`;
        if (area) mensaje += `• *Área aprox.:* ${area} m²\n`;
        mensaje += `• *Servicios:* ${listaServicios}\n`;
        const calculoCompleto = !ultimoCalculo.medidas.problemas.length && !ultimoCalculo.falta.length;
        if (rango.startsWith('S/') && calculoCompleto) mensaje += `• *Importe referencial:* ${rango}\n`;
        mensaje += `\n*Detalle del proyecto:*\n${detalle}`;
        if (ultimoCalculo.valores.length && calculoCompleto && !tieneDesglose) mensaje += `\n\n*Desglose opcional calculado:*\n${resumenCalculadora()}`;
        if (ultimoPlan && !tieneEtapas) mensaje += `\n\n*Presupuesto por etapas:*\n${resumenPresupuesto()}`;
        const url = `https://wa.me/51970534919?text=${encodeURIComponent(mensaje)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
        const confirmacion = $('mensaje-envio');
        if (confirmacion) {
            confirmacion.textContent = 'Se solicitó abrir WhatsApp. Comprueba la nueva pestaña y confirma allí el envío del mensaje; si no se abre, revisa el bloqueo de ventanas emergentes.';
            confirmacion.style.display = 'block';
        }
    });
})();
