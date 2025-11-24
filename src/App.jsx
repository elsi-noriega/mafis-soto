import { baseDatos } from "./base_datos"

export default function App() {
  return (

    <table className="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Nombre del Activo</th>
      <th scope="col">Ubicacion</th>
      <th scope="col">Estado</th>
    </tr>
  </thead>

  <tbody>
    {
      baseDatos.map((activos) => (
       <tr key={activos.id}>
        <td>{activos.id}</td>
        <td>{activos.nombreActivo}</td>
        <td>{activos.ubicacion}</td>
        <td>{activos.Estado}</td>
       </tr>
      ))
    }
  </tbody>
</table>


  )
}

