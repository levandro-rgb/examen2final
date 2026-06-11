import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div className="padre">
        <div className="head">
            <h1>EXAMEN FINAL DE LEONARDO LEVANDRO BOTELLO</h1>
        </div>
        <div className="conte1">
            <h2>MENU</h2>
            <a href="index.html"><button>BIENVENIDA</button></a>
            <a href="pgs/perfil.html"><button>PERFIL</button></a>
        </div>
        <div className="conte2">
            <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src="./mundial.jpg" alt="" />
    </div>
    <div className="carousel-item">
      <img src="./mundial2.jpg" alt="" />
    </div>
    <div className="carousel-item">
      <img src="./mundial3.jpg" alt="" />
    </div>
    <div className="carousel-item">
      <img src="./mundial4.jpg" alt="" />
    </div>
    <div className="carousel-item">
      <img src="./mundial5.jpg" alt="" />
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
        </div>
        <div className="conte3">
            <h2>PUBLICIDAD</h2>
            <img src="./gif.gif" alt="" />
        </div>
        <div className="footer">
            <h4>Diseñado por Leonardo Levandro</h4>
        </div>
    </div>
  )
}

export default App
