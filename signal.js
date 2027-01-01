/* Signal Radio 2027: idioma, reproductor, dial, horarios y mensajes (portada y programación). */

/* Única fuente de los horarios. Hora de Bogotá; días: 0 = domingo … 6 = sábado. */
const TODOS = [0, 1, 2, 3, 4, 5, 6];
const PROGRAMAS = [
    { id: 'schedule-sintonizando', nombre: 'Sintonizando con el Autismo', corto: 'Sintonizando', dias: TODOS, hora: '07:00' },
    { id: 'schedule-sebas', nombre: 'Mr Sebas el Podcast', corto: 'Mr Sebas', dias: [2, 4], hora: '11:00' },
    { id: 'schedule-talks', nombre: 'Charlas Talks', corto: 'Charlas Talks', dias: [3, 5], hora: '12:30' },
    { id: 'schedule-futbol', nombre: 'Hablando de Fútbol', corto: 'Fútbol', dias: TODOS, hora: '15:00' },
    { id: 'schedule-sintonizando', nombre: 'Sintonizando con el Autismo', corto: 'Sintonizando', dias: TODOS, hora: '19:00' },
    { id: 'schedule-sebas', nombre: 'Mr Sebas el Podcast', corto: 'Mr Sebas', dias: [5], hora: '20:00' }
];
const PAISES = [
    ['España', 'Spain', 'Europe/Madrid'],
    ['Argentina', 'Argentina', 'America/Argentina/Buenos_Aires'],
    ['Venezuela', 'Venezuela', 'America/Caracas'],
    ['Colombia', 'Colombia', 'America/Bogota'],
    ['México', 'Mexico', 'America/Mexico_City']
];

/* El español vive en el HTML; aquí solo el inglés. */
const EN = {
    banner_text: '<strong>✨ HAPPY NEW YEAR 2027.</strong> Signal Radio wishes you a peaceful year, at your own pace and in your own way. Thank you for listening.',
    nav_about: 'About us', nav_what_we_do: 'What we do', nav_spaces: 'For your business', nav_schedule: 'Schedule', nav_listen: 'Listen now', menu: 'Menu',
    hero_title: 'Music for focus. Voices for connection.',
    hero_subtitle: 'The first Hispanic-led open signal for the world. Backed by 11 years of experience from Asperger para Asperger®, we use global music and voices of cognitive diversity as a bridge for coexistence and workplace inclusion of neurodivergent talent.',
    open_signal: 'Signal Radio, open signal', volume: 'Volume', sleep: 'Sleep timer', sleep_off: 'Off', today: 'Today on Signal, in your local time',
    how: 'How it works', app_text: 'Can\'t download the app? Use the <a href="https://app.signalradio.club">mobile web version</a>.',
    services_title: 'Our <span class="acento">signal</span>',
    card1_title: 'Online radio', card1_desc: 'A sound ecosystem designed for your mind: instrumental music for focus and voices of cognitive diversity for connection.', card1_cta: 'See the schedule',
    card2_title: 'Talent ecosystem', card2_desc: 'A bridge between neurodivergent potential and real development opportunities.', card2_cta: 'Explore the ecosystem',
    card3_title: 'Talent and diversity', card3_desc: 'A platform promoting cognitive diversity talent. Support the creators.', card3_cta: 'View talent',
    card4_title: 'Neurodivergent voices', card4_desc: 'A global stage to share stories and knowledge, and to celebrate the value of thinking differently.', card4_cta: 'Record a voice message',
    about_title: 'About <span class="acento">us</span>',
    about_desc: 'Signal Radio is the pioneer signal from Asperger para Asperger® to the world. We are the first acoustic stage designed for everyone, where Hispanic cognitive diversity leads a global musical programming.',
    value1_title: 'Inclusion', value1_desc: 'Without barriers.', value2_title: 'Authenticity', value2_desc: 'Real and authentic voices.',
    value3_title: 'Community', value3_desc: 'Support network and mutual growth.', value4_title: 'Innovation', value4_desc: 'Always looking towards the future.',
    spaces_title: 'Signal in your <span class="acento">space</span>', spaces_lead: 'Do you have a cafe, hotel or office?',
    spaces_desc: 'Turn your business into a neuro-inclusive space. Our music is curated to favor calm, concentration and well-being, for your clients and your team, while you support a global cause.',
    benefit1: 'Sound environment without stridency.', benefit2: 'Ideal for deep work and conversations.', benefit3: 'Instrumental and voice, for focus without isolation.', benefit4: 'Digital "Inclusive Brand" badge.',
    btn_certify: 'Certify your space for free',
    badge_header: 'PLAYING HERE', badge_zone: 'NEURO-FRIENDLY ZONE', badge_verified: 'Certified inclusive space', badge_caption: 'Door sticker example',
    cta_title: 'Tune in to the <span class="degradado">future</span>', cta_desc: 'Be part of a community that values talent for what it is.', cta_join: 'Join the community', cta_more: 'More solutions',
    voice_title: 'Your voice, our signal', voice_desc: 'Leave a voice message sharing your experience in the community and your vision on the acceptance of neurodivergent talent. Your voice matters.', voice_btn: 'Record a voice message',
    espectro_title: 'Like what you hear? Get El Espectro Semanal', espectro_desc: 'The free Asperger para Asperger newsletter (in Spanish): Signal Radio and community news, practical guides and the booth of the week. Every weekend in your inbox.', espectro_btn: 'Subscribe for free',
    ecosystem: 'Ecosystem and recognitions', desc_autenticamente: 'Job board', desc_escudo: 'AI app', desc_tienda: 'Store with purpose', desc_revista: 'Tech magazine', desc_sello: 'Neuro-friendly seal', desc_sello_en: 'Global neuro-inclusive seal',
    privacy: 'Privacy', terms: 'Terms', contact: 'Contact', rights: '© 2027 Signal Radio, an initiative by Asperger para Asperger®. All rights reserved.',
    request: 'Request a song', comment_title: 'Suggest music or send a message', f_name: 'Your name', f_email: 'Your email (optional)', f_type: 'Type of message', f_msg: 'Your song suggestion or message', send: 'Send message', close: 'Close',
    opt_general: 'General message', opt_focus: 'Music for focus', opt_relax: 'Music to relax', opt_energy: 'Music for energy',
    modal_title: 'How Signal works',
    step1_title: 'Focus mode, instrumental', step1_desc: 'Our programming base is curated instrumental music to boost your concentration, study or moments of calm. No distracting lyrics.',
    step2_title: 'Human connection', step2_desc: 'Brief interventions from voices of cognitive diversity from around the world. Stories and messages that accompany you without breaking your workflow.',
    step3_title: 'Safe space', step3_desc: 'An environment free of stridency and annoying noises. Designed specifically for auditory sensitivity and mental well-being.',
    step4_title: 'Your turn on air', step4_desc: 'You can send greetings, request songs (focus, relax, energy) or record a voice note to be part of our programming.',
    modal_start: 'Got it, let\'s listen',
    schedule_title: 'Weekly <span class="acento">schedule</span>', schedule_desc: 'The large time is your local time. Below it, the time in each country; (+1) means the next day.',
    s_futbol_desc: 'Analysis, debate and passion for football from a unique perspective, with Gómez and López (in Spanish).', s_talks_title: 'Charlas Talks: Building Realities', s_talks_desc: 'Conversations that inspire and transform realities (in Spanish).', s_sint_desc: 'With various guests (in Spanish).', s_sebas_desc: 'With Sebastián Espino Corvera (in Spanish).',
    d_daily: 'Monday to Sunday', d_wed_fri: 'Wednesdays and Fridays', d_tue_thu: 'Tuesdays and Thursdays', d_fri: 'Fridays', share: 'Share'
};
const AVISOS = {
    es: { listo: 'Listo para escuchar', conectando: 'Conectando…', vivo: 'En vivo', pausa: 'En pausa', error: 'No pudimos conectar. Intenta de nuevo.', escuchar: 'Escuchar', pausar: 'Pausar', siguiente: 'Próximo programa:', noches: 'El temporizador terminó. ¡Buenas noches!', enviando: 'Enviando…', enviado: 'Mensaje enviado. ¡Gracias por escribirnos!', fallo: 'No se pudo enviar el mensaje. Intenta de nuevo.', espera: 'Espera un par de minutos antes de enviar otro mensaje.', copiado: 'Enlace copiado', bogota: 'hora de Bogotá', escuchalo: 'Escúchalo en Signal Radio' },
    en: { listo: 'Ready to play', conectando: 'Connecting…', vivo: 'Live', pausa: 'Paused', error: 'We could not connect. Please try again.', escuchar: 'Play', pausar: 'Pause', siguiente: 'Next show:', noches: 'Sleep timer finished. Good night!', enviando: 'Sending…', enviado: 'Message sent. Thank you for writing!', fallo: 'The message could not be sent. Please try again.', espera: 'Please wait a couple of minutes before sending another message.', copiado: 'Link copied', bogota: 'Bogota time', escuchalo: 'Listen on Signal Radio' }
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch { /* navegación privada */ } };
const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };

/* ---------- Horarios ---------- */
const MIN = 60000, DIA = 1440 * MIN;

/* Emisiones entre ayer y los próximos 7 días. Bogotá es UTC-5 todo el año. */
function emisiones(ahora = new Date()) {
    const enBogota = new Date(ahora - 300 * MIN);
    const medianoche = Date.UTC(enBogota.getUTCFullYear(), enBogota.getUTCMonth(), enBogota.getUTCDate()) + 300 * MIN;
    const lista = [];
    for (let d = -1; d <= 7; d++) {
        const dia = (enBogota.getUTCDay() + d + 7) % 7;
        for (const p of PROGRAMAS) {
            if (!p.dias.includes(dia)) continue;
            const [h, m] = p.hora.split(':').map(Number);
            lista.push({ ...p, fecha: new Date(medianoche + d * DIA + (h * 60 + m) * MIN) });
        }
    }
    return lista.sort((a, b) => a.fecha - b.fecha);
}
const hora = (fecha, zona) => fecha.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: zona });
/* Días que la fecha local se adelanta o atrasa frente a Bogotá: «(+1)» */
function salto(fecha, zona) {
    const dia = (z) => Date.parse(fecha.toLocaleDateString('en-CA', { timeZone: z }));
    const n = Math.round((dia(zona) - dia('America/Bogota')) / DIA);
    return n ? ` (${n > 0 ? '+' : '−'}${Math.abs(n)})` : '';
}

let idioma = 'es';
const t = (k) => AVISOS[idioma][k];

function pintarHorarios() {
    const ahora = new Date(), lista = emisiones(ahora);
    const escala = $('#escala');
    if (escala) {
        const x = (f) => (f.getHours() * 60 + f.getMinutes()) / 14.4;
        $('#aguja').style.left = x(ahora) + '%';
        $('#programas').replaceChildren(...lista.filter((e) => e.fecha.toDateString() === ahora.toDateString()).map((e, i) => {
            const li = document.createElement('li'), b = document.createElement('b');
            b.textContent = hora(e.fecha);
            li.append(b, e.corto);
            li.style.setProperty('--x', x(e.fecha) + '%');
            // nombre a la izquierda en la fila de abajo (así ninguna línea lo cruza) y junto al borde derecho
            li.classList.toggle('final', x(e.fecha) > 86 || (i % 2 === 1 && x(e.fecha) > 10));
            return li;
        }));
        const sig = lista.find((e) => e.fecha > ahora);
        $('#siguiente').textContent = `${t('siguiente')} ${sig.nombre}, ${hora(sig.fecha)}`;
    }
    $$('[data-hora]').forEach((el) => {
        const prog = lista.find((e) => e.id === el.closest('.programa').id && e.hora === el.dataset.hora && e.fecha > ahora);
        el.querySelector('.local').textContent = hora(prog.fecha) + salto(prog.fecha);
        el.querySelector('.paises').replaceChildren(...PAISES.map(([es, en, zona]) => {
            const li = document.createElement('li'), b = document.createElement('b');
            b.textContent = hora(prog.fecha, zona) + salto(prog.fecha, zona);
            li.append((idioma === 'en' ? en : es) + ' ', b);
            return li;
        }));
    });
}

/* ---------- Idioma ---------- */
$$('[data-i18n]').forEach((el) => { el.dataset.es = el.innerHTML; });
function ponerIdioma(nuevo) {
    idioma = nuevo;
    document.documentElement.lang = nuevo;
    $$('[data-i18n]').forEach((el) => { el.innerHTML = nuevo === 'en' ? EN[el.dataset.i18n] : el.dataset.es; });
    $('#idioma').textContent = nuevo === 'en' ? 'Español' : 'English';
    $('#idioma').lang = nuevo === 'en' ? 'es' : 'en';
    const sello = $('#sello'), certificar = $('#certificar');
    if (sello) sello.src = nuevo === 'en' ? 'sello-english.png' : 'logo-neuro-amigable.png';
    if (certificar) certificar.href = 'https://lp.aspergerparaasperger.org/' + (nuevo === 'en' ? 'yuxztnjz' : '22wd5h94');
    pintarEstado();
    pintarHorarios();
}
$('#idioma').addEventListener('click', () => {
    ponerIdioma(idioma === 'es' ? 'en' : 'es');
    guardar('siteLang', idioma);
});

/* ---------- Reproductor: un solo audio para todos los botones ---------- */
const radio = $('#radio');
const FUENTE = 'https://signalradio.aspergerparaasperger.org/listen/signal_radio/radio.mp3';
let estado = 'listo';
function pintarEstado(nuevo = estado) {
    estado = nuevo;
    const activo = estado === 'vivo' || estado === 'conectando';
    document.body.classList.toggle('sonando', activo);
    $$('.estado').forEach((el) => { el.textContent = t(estado); });
    $$('.tocar').forEach((el) => el.setAttribute('aria-label', t(activo ? 'pausar' : 'escuchar')));
}
function escuchar() {
    radio.src = FUENTE; // volver a cargar: así se retoma en vivo y no donde quedó la pausa
    pintarEstado('conectando');
    radio.play().catch((e) => { if (e.name !== 'AbortError') pintarEstado('error'); });
}
function pausar() {
    radio.pause();
    radio.removeAttribute('src'); // deja de descargar la señal
    radio.load();
    pintarEstado('pausa');
}
radio.addEventListener('playing', () => pintarEstado('vivo'));
radio.addEventListener('waiting', () => { if (estado === 'vivo') pintarEstado('conectando'); });
radio.addEventListener('pause', () => { if (estado === 'vivo') pausar(); }); // pausa desde el sistema o los audífonos
radio.addEventListener('error', () => { if (radio.hasAttribute('src')) pintarEstado('error'); });
$$('.tocar').forEach((b) => b.addEventListener('click', () => (document.body.classList.contains('sonando') ? pausar() : escuchar())));
$$('[data-escuchar]').forEach((b) => b.addEventListener('click', () => {
    b.closest('dialog')?.close();
    if (!document.body.classList.contains('sonando')) escuchar();
}));
$('#volumen')?.addEventListener('input', (e) => { radio.volume = e.target.value; });

let reloj;
$('#dormir')?.addEventListener('change', (e) => {
    clearInterval(reloj);
    const fin = Date.now() + e.target.value * MIN, salida = $('#queda');
    salida.textContent = '';
    if (e.target.value === '0') return;
    const paso = () => {
        const queda = Math.ceil((fin - Date.now()) / 1000);
        if (queda > 0) { salida.textContent = `${Math.floor(queda / 60)}:${String(queda % 60).padStart(2, '0')}`; return; }
        clearInterval(reloj);
        e.target.value = '0';
        salida.textContent = '';
        if (document.body.classList.contains('sonando')) pausar();
        $$('.estado').forEach((el) => { el.textContent = t('noches'); });
    };
    paso();
    reloj = setInterval(paso, 1000);
});

/* La barra inferior sobra mientras se ve el receptor */
const receptor = $('#listen');
if (receptor) new IntersectionObserver(([e]) => { $('#barra').hidden = e.isIntersecting; }).observe(receptor);

/* ---------- Menú y ventanas ---------- */
const menu = $('#menu'), abrirMenu = $('#abrir-menu');
const ponerMenu = (si) => { menu.classList.toggle('abierto', si); abrirMenu.setAttribute('aria-expanded', si); };
abrirMenu.addEventListener('click', () => ponerMenu(!menu.classList.contains('abierto')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) ponerMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ponerMenu(false); });
$$('[data-abre]').forEach((b) => b.addEventListener('click', () => $('#' + b.dataset.abre).showModal()));
$$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.cerrar')) d.close(); }));

/* ---------- Mensajes ---------- */
$('#formulario').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target, aviso = $('#aviso-envio'), boton = f.querySelector('[type=submit]');
    if (f.b_check.value) return; // trampa para robots
    if (Date.now() - Number(leer('lastMsgSent')) < 2 * MIN) { aviso.textContent = t('espera'); return; }
    boton.disabled = true;
    aviso.textContent = t('enviando');
    try {
        // no-cors: Google no deja leer la respuesta, solo se detectan fallos de red
        await fetch('https://script.google.com/macros/s/AKfycbz32V9hOaLUD4n69xyo6nbJ1hlKG096KajYY0HqUJqRNi945O09NOHXV_66_X_zeAiM/exec', {
            method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre: f.nombre.value, correo: f.correo.value, mensaje: f.mensaje.value, tipo: f.tipo.value })
        });
        f.reset();
        guardar('lastMsgSent', Date.now());
        aviso.textContent = t('enviado');
    } catch {
        aviso.textContent = t('fallo');
    }
    boton.disabled = false;
});

/* ---------- Compartir un programa ---------- */
$$('[data-comparte]').forEach((b) => b.addEventListener('click', async () => {
    const prog = b.closest('.programa'), url = `${location.origin}${location.pathname}#${prog.id}`;
    const text = `${prog.querySelector('h2').textContent.trim()}. ${t('escuchalo')}: ${url}`;
    try {
        if (navigator.share) return await navigator.share({ title: 'Signal Radio', text });
        await navigator.clipboard.writeText(text);
        b.textContent = t('copiado');
        setTimeout(() => { b.innerHTML = idioma === 'en' ? EN.share : b.dataset.es; }, 2500);
    } catch (err) {
        if (err.name !== 'AbortError') prompt(t('escuchalo'), url);
    }
}));

ponerIdioma((leer('siteLang') || navigator.language).startsWith('en') ? 'en' : 'es');
setInterval(pintarHorarios, MIN);
