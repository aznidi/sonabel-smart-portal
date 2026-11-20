import { useState } from "react";

function Test() {
  const [compteur, setCompteur] = useState(0);
  const [villes, setVilles] = useState([]);
  const [ville, setVille] = useState("");

  const increment = () => {
    setCompteur((prev) => prev + 1);
  };
  return (
    <div>
      <p>{compteur}</p>
      <button onClick={increment}>+ 1</button>
      <h2>Etat de type Liste deroulante</h2>
      Ville:{" "}
      <input
        type="text"
        name="ville"
        id="ville"
        onChange={(e) => setVille(e.target.value)}
      />
      <button onClick={() => setVilles((prev) => [...prev, ville])}>
        Ajouter
      </button>
      <ul>
        {villes.map((ville, i) => (
          <li key={i}>{ville}</li>
        ))}
      </ul>
    </div>
  );
}

export default Test;
