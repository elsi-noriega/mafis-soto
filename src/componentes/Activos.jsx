
import { useState, useEffect } from 'react'
// fetch : es la funcion nativa del navegardor para hacerse peticiones http y traer o recivir datos de un servidor 
// QUE HACE : 1 dvuelve un Promise
//            2 por defecto hace un get pero puedes cambiar metodos, header, body, etc.
//            3 La respuesta la tienen que convertir a json 
//            4 se gestiona con .the .cap o con await
export default function Activos() {

  const [datos, setDatos] = useState([]);
  const [mostrarForm, setMostrarForm] = useState(false)
  const [form, setForm] = useState({
    nombreActivo:"",
    ubicacion:"",
    estado:"Activo",
  });


  useEffect(()=>{
    fetch("http://localhost:5000/Activos") // una funcion del navegador que nos permite conestarnos a flask
    .then((res) => res.json()) // convertir los datoa json 
    .then((data) => setDatos(data)); // llamamos los datos de la variable y la pasamos a setDatos como argumento 
  }, []);

  const crear = async () => {
    if (!form.nombreActivo.trim() || ! from.ubicacion.trim()) 
      return alert("Completa los campos");
      const res = await fetch("http://localhost:5000/activos", {
        method: "POST",
        headers:{"Content-Type": "application/json"},
        body: JSON.stringify(form),
      });
      if (!res.ok) return alert("Error al crear");
      const nueva = await fetch ("http://localhost:5000/activos").then((r) => r.json()
    );
  };


  return (
     <>
      <h2 className="mb-3">Activos</h2>

      <button
        className="btn btn-primary mb-3"
        onClick={() => setMostrarForm(true)}
      >
        Nuevo Activo
      </button>

      {mostrarForm && (
        <div className="card mb-3">
          <div className="card-body">
            <h5>Crear Activo</h5>

            <input
              className="form-control mb-2"
              placeholder="Nombre"
              value={form.nombreActivo}
              onChange={(e) =>
                setForm({ ...form, nombreActivo: e.target.value })
              }
            />

            <input
              className="form-control mb-2"
              placeholder="Ubicación"
              value={form.ubicacion}
              onChange={(e) =>
                setForm({ ...form, ubicacion: e.target.value })
              }
            />

            <select
              className="form-select mb-2"
              value={form.estado}
              onChange={(e) => setForm({ ...form, estado: e.target.value })}
            >
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
            </select>

            <button
              className="btn btn-success btn-sm me-2"
              onClick={crear}
            >
              Guardar
            </button>

            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setMostrarForm(false)}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Ubicación</th>
            <th>Estado</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((activo) => (
            <tr key={activo.id}>
              <td>{activo.id}</td>
              <td>{activo.nombreActivo}</td>
              <td>{activo.ubicacion}</td>
              <td>{activo.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}