import {useContext,useState,useEffect}from 'react';
import { TemaContext } from '../context/TemaContext';



function PaginaPrincipal() {
    const {tema, alternarTema} = useContext(TemaContext);
    const[texto,setTexto]=useState  ('');
   const [mensajes, setMensajes] = useState(() => {
    const guardados = localStorage.getItem('chat-mensajes');
    return guardados ? JSON.parse(guardados) : [];
});
    //agregado de useEffect para guardar los mensajes en el localstorage


    useEffect(() => {
        localStorage.setItem('chat-mensajes', JSON.stringify(mensajes));
    }, [mensajes]);

    const esClaro = tema === 'claro';

    function borrarMensajes(){
        if (!window.confirm('¿Borrar todo el historial?')) return;
          setMensajes([]);
    }

    function enviarMensaje(evento) {
        evento.preventDefault();

        const contenido = texto.trim();
        if (!contenido) return;

        const nuevoMensaje = {
            id: crypto.randomUUID(),
            texto: contenido,
            autor: 'Tú',
            hora: new Date().toLocaleTimeString('es-AR', {
                hour: '2-digit',
                minute: '2-digit'
            })
        };

        setMensajes((actuales) => [...actuales, nuevoMensaje]);
        setTexto('');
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
        }
    };

    return (
        <main style={estilos.pagina}>
            <section style={estilos.chat} aria-label="Chat">
                <header style={estilos.encabezado}>
                    <h1>Chat</h1>
                    <button type="button" onClick={alternarTema}>
                        Cambiar a modo {esClaro ? 'oscuro' : 'claro'}
                    </button>
                </header>

                <div style={estilos.conversacion} aria-live="polite">
                    {mensajes.length === 0 ? (
                        <p>Aún no hay mensajes. ¡Escribe el primero!</p>
                    ) : (
                        mensajes.map((mensaje) => (
                            <article
                                key={mensaje.id}
                                style={{
                                    alignSelf: 'flex-end',
                                    maxWidth: '80%',
                                    padding: '10px 14px',
                                    borderRadius: '12px',
                                    backgroundColor: '#2563eb',
                                    color: '#ffffff'
                                }}
                            >
                                <strong>{mensaje.autor}</strong>
                                <p style={{ margin: '6px 0' }}>{mensaje.texto}</p>
                                <small>{mensaje.hora}</small>
                            </article>
                        ))
                    )}
                </div>

                <form onSubmit={enviarMensaje} style={estilos.formulario}>
                    <label htmlFor="mensaje" style={{ display: 'none' }}>
                        Escribe un mensaje
                    </label>
                    <input
                        id="mensaje"
                        type="text"
                        value={texto}
                        onChange={(evento) => setTexto(evento.target.value)}
                        placeholder="Escribe un mensaje..."
                        style={{ flex: 1, padding: '10px' }}
                    />
                    <button type="submit" disabled={!texto.trim()}>
                        Enviar
                    </button>
                </form>
                <button type="button" onClick={borrarMensajes}>
    Borrar historial
</button>
            </section>
        </main>
    );
}

export default PaginaPrincipal;