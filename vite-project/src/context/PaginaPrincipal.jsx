import {useContext} from 'react'
import{TemaContext} from '../context/TemaContext';
import {useContext,useState} from 'react';

//1.Estado
const [productos, setProductos]=useState([
   nombre:'',
   precio:'',
   stock:'',
   
]);

function PaginaPrincipal(){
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
        </div>
    );
}   
export default PaginaPrincipal;