
import './App.css'
import Tarjeta from './tarjeta.jsx'
import Tarjeta2 from './Tarjeta2.jsx'
import Saludo from './Saludo.jsx'
import TarjetaPersonal from './TaretaPersonal.jsx'
import Saludo2 from './Saludo2.jsx'
function App() {

  return (
    <>
      <Tarjeta />
      <Tarjeta2 titulo="Mi tarjeta personalizada" />
      <Saludo nombre="Juan" />
      <Saludo nombre="Maria" />
      <Saludo nombre="Carlos" />
      <TarjetaPersonal />
      <Saludo2 />
    </>
  )
}

export default App
