import "./CSS/global.css";

import Header from "./Components/Header";
import Inicio from "./Components/Inicio";
import Produtos from "./Components/Produtos";
import Contato from "./Components/Contato";
import Sobre from "./Components/Sobre";
import Footer from "./Components/Footer";


function App() {
  return (
    <>
      <Header />

      <main>
        <Inicio />
        <Produtos />
        <Contato />
        <Sobre />
      </main>

      <Footer />
    </>
  );
}

export default App;

