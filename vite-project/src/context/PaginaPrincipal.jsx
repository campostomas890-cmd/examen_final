import { useContext, useEffect, useRef, useState } from 'react';
import { TemaContext } from '../context/TemaContext';

const RESPUESTAS_DEMO = [
    '¡Qué bueno! 😊',
    'Jaja, te entiendo.',
    '¿Y qué pasó después?',
    'Me alegra que me lo cuentes.'
];

function PaginaPrincipal() {
    const { tema, alternarTema } = useContext(TemaContext);
    const [texto, setTexto] = useState('');
    const [mensajes, setMensajes] = useState(() => {
        const guardados = localStorage.getItem('chat-mensajes');
        return guardados ? JSON.parse(guardados) : [];
    });
    const [escribiendo, setEscribiendo] = useState(false);
    const temporizadores = useRef(new Set());
    const esClaro = tema === 'claro';

    useEffect(() => {
        localStorage.setItem('chat-mensajes', JSON.stringify(mensajes));
    }, [mensajes]);

    useEffect(() => {
        const pendientes = temporizadores.current;

        return () => {
            pendientes.forEach((temporizador) => {
                window.clearTimeout(temporizador);
            });
        };
    }, []);

    function enviarMensaje(evento) {
        evento.preventDefault();
        const contenido = texto.trim();

        if (!contenido) return;

        const hora = () => new Date().toLocaleTimeString('es-AR', {
            hour: '2-digit',
            minute: '2-digit'
        });

        setMensajes((actuales) => [
            ...actuales,
            {
                id: crypto.randomUUID(),
                texto: contenido,
                autor: 'Tú',
                hora: hora()
            }
        ]);
        setTexto('');
        setEscribiendo(true);

        let temporizador;
        temporizador = window.setTimeout(() => {
            temporizadores.current.delete(temporizador);
            const respuesta = RESPUESTAS_DEMO[
                Math.floor(Math.random() * RESPUESTAS_DEMO.length)
            ];

            setMensajes((actuales) => [
                ...actuales,
                {
                    id: crypto.randomUUID(),
                    texto: respuesta,
                    autor: 'Sofi',
                    hora: hora()
                }
            ]);
            setEscribiendo(temporizadores.current.size > 0);
        }, 900);

        temporizadores.current.add(temporizador);
    }

    function borrarMensajes() {
        if (!window.confirm('¿Borrar todo el historial?')) return;

        temporizadores.current.forEach((temporizador) => {
            window.clearTimeout(temporizador);
        });
        temporizadores.current.clear();
        setEscribiendo(false);
        setMensajes([]);
    }

    const estilos = {
        pagina: {
            minHeight: '100vh',
            padding: '32px 16px',
            backgroundColor: esClaro ? '#f3f4f6' : '#1a1a1a',
            color: esClaro ? '#222222' : '#ffffff',
            fontFamily: 'Arial, sans-serif'
        },
        chat: {
            maxWidth: '600px',
            margin: '0 auto',
            border: '1px solid #888',
            borderRadius: '12px',
            overflow: 'hidden',
            backgroundColor: esClaro ? '#ffffff' : '#252525'
        },
        encabezado: {
            padding: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            borderBottom: '1px solid #888'
        },
        conversacion: {
            minHeight: '300px',
            maxHeight: '420px',
            overflowY: 'auto',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
        },
        formulario: {
            display: 'flex',
            gap: '8px',
            padding: '12px',
            borderTop: '1px solid #888'
        },
        nota: {
            padding: '0 12px 12px',
            margin: 0,
            fontSize: '12px',
            opacity: 0.75
        }
    };

    return (
        <main style={estilos.pagina}>
            <section style={estilos.chat} aria-label="Chat de demostración">
                <header style={estilos.encabezado}>
                    <div>
                        <h1 style={{ margin: 0 }}>Sofi</h1>
                        <small>Chat de demostración</small>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" onClick={alternarTema}>
                            Modo {esClaro ? 'oscuro' : 'claro'}
                        </button>
                        <button
                            type="button"
                            onClick={borrarMensajes}
                            disabled={mensajes.length === 0}
                        >
                            Borrar chat
                        </button>
                    </div>
                </header>

                <div style={estilos.conversacion} aria-live="polite">
                    {mensajes.length === 0 ? (
                        <p>Saluda a Sofi para empezar la conversación.</p>
                    ) : (
                        mensajes.map((mensaje) => {
                            const esPropio = mensaje.autor === 'Tú';

                            return (
                                <article
                                    key={mensaje.id}
                                    style={{
                                        alignSelf: esPropio ? 'flex-end' : 'flex-start',
                                        maxWidth: '80%',
                                        padding: '10px 14px',
                                        borderRadius: esPropio
                                            ? '16px 16px 4px 16px'
                                            : '16px 16px 16px 4px',
                                        backgroundColor: esPropio
                                            ? '#2563eb'
                                            : esClaro ? '#e5e7eb' : '#3a3a3a',
                                        color: esPropio || !esClaro ? '#ffffff' : '#222222'
                                    }}
                                >
                                    <strong>{mensaje.autor}</strong>
                                    <p style={{ margin: '6px 0' }}>{mensaje.texto}</p>
                                    <small>{mensaje.hora}</small>
                                </article>
                            );
                        })
                    )}
                    {escribiendo && <small>Sofi está escribiendo...</small>}
                </div>

                <form onSubmit={enviarMensaje} style={estilos.formulario}>
                    <input
                        type="text"
                        value={texto}
                        onChange={(evento) => setTexto(evento.target.value)}
                        placeholder="Escribe un mensaje..."
                        aria-label="Escribe un mensaje"
                        style={{ flex: 1, minWidth: 0, padding: '10px' }}
                    />
                    <button type="submit" disabled={!texto.trim()}>
                        Enviar
                    </button>
                </form>
                <p style={estilos.nota}>
                    Las respuestas de Sofi son simuladas y el historial se guarda solo en este navegador.
                </p>
            </section>
        </main>
    );
}

export default PaginaPrincipal;
