import "../styles/liste-abonnes.css";
import ClientCard from "./ClientCard";
import '../styles/liste-abonnes.css'


function ListeAbonnes({ abonnes }) {
  return (
    <div className="liste-abonnes">
      {abonnes.map((client, _i) => (
        <ClientCard client={client} key={_i} />
      ))}
    </div>
  );
}

export default ListeAbonnes;

// import ClientCard from "./ClientCard";

// function ListeAbonnes({ abonnes }) {
//   return (
//     <div>
//       {abonnes.map((client, _i) => {
//         <>
//           <ClientCard client={client} key={_i} />
//         </>;
//       })}
//     </div>
//   );
// }

// export default ListeAbonnes;
