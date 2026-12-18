import { createContext, useState} from 'react';

//creamos el contexto (un canal de comunicacion

export const TemaContext =createContext();

//crear el provider para manejar estado y compartirlo 
export function TemaProvider({children}){
    const[tema,setTema]=useState('claro');//es para que este blanco el chat
const alternarTema=()=>{
    setTema((prev) => (prev === 'claro' ? 'oscuro' : 'claro'));
};
return(
    <TemaContext.Provider value={{tema, alternarTema}}>
        {children}
    </TemaContext.Provider>
);
}