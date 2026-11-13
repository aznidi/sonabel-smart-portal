import "../styles/bandeau-alerte.css";

function BandeauAlerte() {
  return (
    <div className="bandeau-alerte">
      <h2>Nom du quartier: Anfa </h2>
      <p>Heure de debut: 10h00 </p>
      <p>
        {" "}
        Statut : <span style={{ color: 'red' }}>"En Cours"</span>
      </p>
    </div>
  );
}

export default BandeauAlerte;
