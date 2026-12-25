import { useContext, useEffect, useRef, useState } from 'react';
import { TemaContext } from '../context/TemaContext';
import './PaginaPrincipal.css';

const CONTACTOS = [
    { id: 'sofi', nombre: 'Sofi', estado: 'En línea' },
    { id: 'mateo', nombre: 'Mateo', estado: 'Desconectado' },
    { id: 'valentina', nombre: 'Valentina', estado: 'En línea' },
    { id: 'nico', nombre: 'Nico', estado: 'Desconectado' },
    { id: 'camila', nombre: 'Camila', estado: 'Desconectado' }
];

const RESPUESTAS_DEMO = [
    '¡Qué bueno! 😊',
    'Jaja, te entiendo.',
    '¿Y qué pasó después?',
    'Me alegra que me lo cuentes.'
];

function PaginaPrincipal() {
    const { tema, alternarTema } = useContext(TemaContext);
    const [contactoActivoId, setContactoActivoId] = useState('sofi');
    const [texto, setTexto] = useState('');
    const [conversaciones, setConversaciones] = useState(() => {
        const guardadas = localStorage.getItem('chat-conversaciones');
        if (guardadas) return JSON.parse(guardadas);

        const mensajesAnteriores = localStorage.getItem('chat-mensajes');
        return mensajesAnteriores ? { sofi: JSON.parse(mensajesAnteriores) } : {};
    });
    const [escribiendo, setEscribiendo] = useState({});
    const temporizadores = useRef(new Map());
    const contactoActivo = CONTACTOS.find(({ id }) => id === contactoActivoId) ?? CONTACTOS[0];
    const mensajes = conversaciones[contactoActivoId] ?? [];
    const esClaro = tema === 'claro';

    useEffect(() => {
        localStorage.setItem('chat-conversaciones', JSON.stringify(conversaciones));
    }, [conversaciones]);

    useEffect(() => {
        const pendientesPorContacto = temporizadores.current;

        return () => {
            pendientesPorContacto.forEach((pendientes) => {
                pendientes.forEach((temporizador) => {
                    window.clearTimeout(temporizador);
                });
            });
        };
    }, []);

    function agregarMensaje(contactoId, mensaje) {
        setConversaciones((actuales) => ({
            ...actuales,
            [contactoId]: [...(actuales[contactoId] ?? []), mensaje]
        }));
    }

    function enviarMensaje(evento) {
        evento.preventDefault();
        const contenido = texto.trim();

        if (!contenido) return;

        const hora = () => new Date().toLocaleTimeString('es-AR', {
            hour: '2-digit',
            minute: '2-digit'
        });

        agregarMensaje(contactoActivoId, {
            id: crypto.randomUUID(),
            texto: contenido,
            autor: 'Tú',
            hora: hora()
        });
        setTexto('');

        if (contactoActivo.estado !== 'En línea') return;

        setEscribiendo((actuales) => ({ ...actuales, [contactoActivoId]: true }));

        const pendientes = temporizadores.current.get(contactoActivoId) ?? new Set();
        let temporizador;

        temporizador = window.setTimeout(() => {
            pendientes.delete(temporizador);
            if (pendientes.size === 0) {
                temporizadores.current.delete(contactoActivoId);
            }

            const respuesta = RESPUESTAS_DEMO[
                Math.floor(Math.random() * RESPUESTAS_DEMO.length)
            ];

            agregarMensaje(contactoActivoId, {
                id: crypto.randomUUID(),
                texto: respuesta,
                autor: contactoActivo.nombre,
                hora: hora()
            });
            setEscribiendo((actuales) => ({
                ...actuales,
                [contactoActivoId]: pendientes.size > 0
            }));
        }, 900);

        pendientes.add(temporizador);
        temporizadores.current.set(contactoActivoId, pendientes);
    }

    function borrarMensajes() {
        if (!window.confirm(`¿Borrar la conversación con ${contactoActivo.nombre}?`)) return;

        const pendientes = temporizadores.current.get(contactoActivoId);
        pendientes?.forEach((temporizador) => window.clearTimeout(temporizador));
        temporizadores.current.delete(contactoActivoId);
        setEscribiendo((actuales) => ({ ...actuales, [contactoActivoId]: false }));
        setConversaciones((actuales) => ({ ...actuales, [contactoActivoId]: [] }));
    }

    return (
        <main className={`chat-page ${esClaro ? 'theme-light' : 'theme-dark'}`}>
            <div className="chat-layout">
                <aside className="chat-sidebar" aria-label="Contactos">
                    <header className="sidebar-heading">
                        <div>
                            <p className="eyebrow">MENSAJES</p>
                            <h2>Conversaciones</h2>
                        </div>
                        <button
                            className="icon-button"
                            type="button"
                            onClick={alternarTema}
                            aria-label={`Cambiar a modo ${esClaro ? 'oscuro' : 'claro'}`}
                            title={`Cambiar a modo ${esClaro ? 'oscuro' : 'claro'}`}
                        >
                            {esClaro ? '☾' : '☀'}
                        </button>
                    </header>

                    <nav className="contact-list" aria-label="Lista de contactos">
                        {CONTACTOS.map((contacto) => {
                            const ultimoMensaje = conversaciones[contacto.id]?.at(-1);
                            const seleccionado = contacto.id === contactoActivoId;

                            return (
                                <button
                                    key={contacto.id}
                                    className={`contact-item ${seleccionado ? 'selected' : ''}`}
                                    type="button"
                                    onClick={() => {
                                        setContactoActivoId(contacto.id);
                                        setTexto('');
                                    }}
                                    aria-pressed={seleccionado}
                                >
                                    <span className="contact-avatar" aria-hidden="true">
                                        {contacto.nombre[0]}
                                        <span
                                            className={`presence-dot ${
                                                contacto.estado === 'En línea' ? 'online' : ''
                                            }`}
                                        />
                                    </span>
                                    <span className="contact-details">
                                        <span className="contact-name">{contacto.nombre}</span>
                                        <span className="contact-status">{contacto.estado}</span>
                                        <span className="contact-preview">
                                            {ultimoMensaje?.texto ?? 'Todavía no hay mensajes'}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </nav>

                    <p className="sidebar-note">Una demo sencilla para conversar.</p>
                </aside>

                <section className="chat-panel" aria-label={`Chat con ${contactoActivo.nombre}`}>
                    <header className="chat-header">
                        <div className="active-contact">
                            <span className="contact-avatar large" aria-hidden="true">
                                {contactoActivo.nombre[0]}
                                <span
                                    className={`presence-dot ${
                                        contactoActivo.estado === 'En línea' ? 'online' : ''
                                    }`}
                                />
                            </span>
                            <div>
                                <h1>{contactoActivo.nombre}</h1>
                                <p className="active-status">
                                    <span
                                        className={`status-indicator ${
                                            contactoActivo.estado === 'En línea' ? 'online' : ''
                                        }`}
                                    />
                                    {contactoActivo.estado}
                                </p>
                            </div>
                        </div>
                        <button
                            className="text-button"
                            type="button"
                            onClick={borrarMensajes}
                            disabled={mensajes.length === 0}
                        >
                            Borrar chat
                        </button>
                    </header>

                    <div className="message-list" role="log" aria-live="polite">
                        {mensajes.map((mensaje) => {
                            const esPropio = mensaje.autor === 'Tú';

                            return (
                                <article
                                    key={mensaje.id}
                                    className={`message ${esPropio ? 'message-own' : 'message-other'}`}
                                >
                                    <p className="message-author">{mensaje.autor}</p>
                                    <p className="message-text">{mensaje.texto}</p>
                                    <time className="message-time">{mensaje.hora}</time>
                                </article>
                            );
                        })}
                        {escribiendo[contactoActivoId] && (
                            <p className="typing-indicator">
                                {contactoActivo.nombre} está escribiendo...
                            </p>
                        )}
                        {contactoActivo.estado === 'Desconectado' && mensajes.length > 0 && (
                            <p className="offline-note">
                                {contactoActivo.nombre} está desconectado. Tus mensajes quedan guardados en esta demo.
                            </p>
                        )}
                    </div>

                    <form className="message-composer" onSubmit={enviarMensaje}>
                        <label className="visually-hidden" htmlFor="mensaje">
                            Escribe un mensaje
                        </label>
                        <input
                            id="mensaje"
                            type="text"
                            value={texto}
                            onChange={(evento) => setTexto(evento.target.value)}
                            placeholder={`Escribe a ${contactoActivo.nombre}...`}
                            autoComplete="off"
                        />
                        <button type="submit" disabled={!texto.trim()}>
                            Enviar
                        </button>
                    </form>

                    <p className="demo-note">
                        Contactos y respuestas simulados; cada historial se guarda en este navegador.
                    </p>
                </section>
            </div>
        </main>
    );
}

export default PaginaPrincipal;
