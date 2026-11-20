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
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateInputs = () => {
    let newErrors = {};

    if (!formData.id.trim()) newErrors.id = "Id est obligatoire";
    if (!formData.nom.trim()) newErrors.nom = "nom est obligatoire";
    if (!formData.age.trim()) newErrors.age = "age est obligatoire";
    if (!formData.sexe.trim()) newErrors.sexe = "sexe est obligatoire";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateInputs();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setClients([...clients, formData]);
    setFormData({
      id: "",
      nom: "",
      age: "",
      sexe: "",
    });
    setErrors({});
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
        {errors.id && <span className="error">{errors.id}</span>}
        <input
          type="text"
          value={formData.nom}
          id="nom"
          name="nom"
          placeholder="nom"
          onChange={handleChange}
        />
        {errors.nom && <span className="error">{errors.nom}</span>}
        <input
          type="number"
          value={formData.age}
          id="age"
          name="age"
          placeholder="age"
          onChange={handleChange}
        />
        {errors.age && <span className="error">{errors.age}</span>}
        <input
          type="text"
          value={formData.sexe}
          id="sexe"
          name="sexe"
          placeholder="sexe"
          onChange={handleChange}
        />
        {errors.sexe && <span className="error">{errors.sexe}</span>}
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
