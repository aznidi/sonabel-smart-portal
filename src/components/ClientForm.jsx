import { useState } from "react";
import "../styles/client-form.css";

function ClientForm() {
  const [formData, setFormData] = useState({
    id: "",
    nom: "",
    age: "",
    sexe: "",
  });
  const [clients, setClients] = useState([]);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setClients([...clients, formData]);
    setFormData({
      id: "",
      nom: "",
      age: "",
      sexe: "",
    });
  };

  return (
    <div>
      <form id="form-client" onSubmit={handleSubmit}>
        <input
          type="number"
          value={formData.id}
          id="id"
          name="id"
          placeholder="id"
          onChange={handleChange}
        />
        <input
          type="text"
          value={formData.nom}
          id="nom"
          name="nom"
          placeholder="nom"
          onChange={handleChange}
        />
        <input
          type="number"
          value={formData.age}
          id="age"
          name="age"
          placeholder="age"
          onChange={handleChange}
        />
        <input
          type="text"
          value={formData.sexe}
          id="sexe"
          name="sexe"
          placeholder="sexe"
          onChange={handleChange}
        />
        <button type="submit"> Ajouter</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Age</th>
            <th>Sexe</th>
          </tr>
        </thead>

        <tbody id="liste-clients">
          {clients.map((client, index) => (
            <tr key={index}>
              <td>{client.id} </td>
              <td>{client.nom} </td>
              <td>{client.age} </td>
              <td>{client.sexe} </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ClientForm;
