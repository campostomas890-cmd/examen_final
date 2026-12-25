import { createContext, useState, useEffect} from 'react';

//creamos el contexto (un canal de comunicacion

export const TemaContext =createContext();

//crear el provider para manejar estado y compartirlo 
export function TemaProvider({children}){
    const [tema, setTema] = useState(() => localStorage.getItem('tema') ?? 'claro');

    useEffect(() => {
        localStorage.setItem('tema', tema);
    }, [tema]);

    const alternarTema = () => {
        setTema((prev) => (prev === 'claro' ? 'oscuro' : 'claro'));
    };

    return (
        <TemaContext.Provider value={{ tema, alternarTema }}>
            {children}
        </TemaContext.Provider>
    );
}