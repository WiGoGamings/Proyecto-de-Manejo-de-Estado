import { useState } from "react";
import "./App.css";

function App() {
  const [productos, setProductos] = useState([]);
  const [nuevoProducto, setNuevoProducto] = useState("");

  const agregarProducto = () => {
    if (nuevoProducto.trim() !== "") {
      setProductos([...productos, nuevoProducto]);
      setNuevoProducto("");
    }
  };

  const eliminarProducto = (indexAEliminar) => {
    setProductos(productos.filter((_, index) => index !== indexAEliminar));
  };

  return (
    <div className="contenedor">
      <h1>Lista de Compras</h1>

      <div className="acciones">
        <input
          type="text"
          value={nuevoProducto}
          onChange={(evento) => setNuevoProducto(evento.target.value)}
          placeholder="Escribe tu producto que deseas agregar"
        />
        <button onClick={agregarProducto}>Agregar a la lista</button>
      </div>

      <ul>
        {productos.map((producto, index) => (
          <li key={index}>
            <span>{producto}</span>
            <button onClick={() => eliminarProducto(index)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

