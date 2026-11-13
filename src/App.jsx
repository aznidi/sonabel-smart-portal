import ListeAbonnes from "./components/ListeAbonnes";
import { abonnes } from "./data/abonnes";

function App() {
  return (
    <div>
      <ListeAbonnes abonnes={abonnes} />
    </div>
  );
}

export default App;
