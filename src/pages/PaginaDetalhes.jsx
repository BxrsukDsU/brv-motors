import { useParams, Link } from 'react-router-dom';
import DetalhesModelo from '../components/DetalhesModelo';

const PaginaDetalhes = (props) => {
  const { id } = useParams();

  if (props.carregando) {
    return (
      <section className="secao-detalhes">
        <div className="estado-catalogo">
          <p>Carregando detalhes do veículo...</p>
        </div>
      </section>
    );
  }

  const carroEncontrado = props.carros.find(
    (item) => String(item.id) === String(id)
  );

  if (!carroEncontrado) {
    return (
      <section className="secao-detalhes">
        <div className="estado-catalogo estado-erro">
          <p>Veículo não encontrado.</p>
          <Link to="/estoque" className="botao-voltar">
            ← Voltar ao estoque
          </Link>
        </div>
      </section>
    );
  }

  return (
    <DetalhesModelo
      carro={carroEncontrado}
      aoVoltar={props.aoVoltar}
      aoSolicitarProposta={props.aoSolicitarProposta}
    />
  );
};

export default PaginaDetalhes;