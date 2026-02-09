import "../CSS/produtos.css";
import CardsProduto from "./CardsProduto";

function Produtos() {
  return (
    <section className="containerProdutos" id="produtos">
      <h2>Catálogo de Produtos</h2>

      <div className="containerListsprod">
        <CardsProduto />
        <CardsProduto />
        <CardsProduto />
        <CardsProduto />
      </div>
    </section>
  );
}

export default Produtos;

