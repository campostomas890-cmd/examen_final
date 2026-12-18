import './App.css'
import {TemaProvider} from './context/TemaContext'
import PaginaPrincipal from './context/PaginaPrincipal.jsx'
function App() {
  return (
    <TemaProvider>
      <PaginaPrincipal />
    </TemaProvider>
  )
}

export default App
