import "../styles/carte-abonne.css";
function ClientCard({ client }) {
  return (
    <div className="carte-abonne">
      <h2>{client.nom}</h2>
      <p> Compteur : {client.compteur}</p>
      <p>Ville: {client.ville}</p>
      <p>Consommation : {client.consommation} KwH</p>
      <p>Reseau : {client.reseau} </p>
    </div>
  );
}

export default ClientCard;
