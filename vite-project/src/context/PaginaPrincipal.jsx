import{TemaContext} from '../context/TemaContext';
import {useContext,useState} from 'react';

//1.Seccion de funciones
function PaginaPrincipal(){
    //2.Seccion estado
const [texto, setTexto] = useState('');
const [mensajes, setMensajes] = useState([]);

    function handleSubmit(evento){
        evento.preventDefault();
        const contenido = texto.trim();

        if (!contenido) return;

        setMensajes((actuales) => [...actuales, contenido]);
        setTexto('');
    }

    //consumir el contexto directamente desde cuaqluier nivel
    const{ tema, alternarTema}=useContext(TemaContext);

    const estiloVsiual={
        backgroundColor: tema==='claro'? '#ffffff': '#1a1a1a',
        color: tema ==='claro'? '#222222' : '#ffffff',
        minHeight: '100vh',
        padding: '40px',
        textAlign: 'center',
        transition: 'all 0.3s  ease'
    };

    return(
        
        
        <div style={estiloVsiual}>
            <h1>Practicando Context API en react</h1>
            <p>El tema global actual es: <strong>{tema.toUpperCase()}</strong></p>
            
            <button
            onClick={alternarTema}
            style={{
                padding: '10px 20px',
                fontSize: '16px',
                cursor: 'pointer',
                borderRadius:'5px',
                border: 'none',
                backgroundColor: tema === 'claro' ? '#222222': '#ffffff' 
            }}
            >
                cambiar a modo {tema === 'claro'?'oscuro':'claro'}
            </button>

            <form onSubmit={handleSubmit}>
                <label>
                    Escribe un mensaje:
                    <input
                        type="text"
                        value={texto}
                        onChange={(evento) => setTexto(evento.target.value)}
                    />
                </label>
                <button type="submit">Enviar</button>
            </form>

            <ul>
                {mensajes.map((mensaje, indice) => (
                    <li key={indice}>{mensaje}</li>
                ))}
            </ul>
        </div>
    );

}

   
export default PaginaPrincipal;
