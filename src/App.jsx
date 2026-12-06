import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import DestaquePrincipal from './components/DestaquePrincipal';
import ModelosDestaque from './components/ModelosDestaque';
import SecaoContato from './components/SecaoContato';
import Footer from './components/Footer';
import PaginaEstoque from './pages/PaginaEstoque';
import PaginaDetalhes from './pages/PaginaDetalhes';
import './App.css';

export const BASE_URL_ESTATICA = 'https://BxrsukDsU.github.io/brv-motors-estatico';
export const URL_CARROS = `${BASE_URL_ESTATICA}/carros.json`;

export const montarUrlImagem = (caminhoImagem) => {
  if (!caminhoImagem) {
    return '';
  }

  if (caminhoImagem.startsWith('http://') || caminhoImagem.startsWith('https://')) {
    return caminhoImagem;
  }

  const caminhoLimpo = caminhoImagem.replace(/^\/+/, '');

  if (caminhoLimpo.startsWith('imagens/')) {
    return `${BASE_URL_ESTATICA}/${caminhoLimpo}`;
  }

  return `${BASE_URL_ESTATICA}/imagens/${caminhoLimpo}`;
};

const normalizarCarro = (carro) => {
  const coresNormalizadas = Array.isArray(carro.cores)
    ? carro.cores.map((cor) => ({
        ...cor,
        imagem: montarUrlImagem(cor.imagem || carro.imagem),
      }))
    : [];

  return {
    ...carro,
    imagem: montarUrlImagem(carro.imagem),
    cores: coresNormalizadas,
  };
};

const App = () => {
  const [carros, setCarros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState('TODOS');
  const [ordenacao, setOrdenacao] = useState('destaque');
  const [propostaSelecionada, setPropostaSelecionada] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const buscarCarros = async () => {
      try {
        setCarregando(true);
        setErro('');

        const resposta = await fetch(URL_CARROS);

        if (!resposta.ok) {
          throw new Error('Não foi possível carregar os veículos.');
        }

        const dados = await resposta.json();
        const listaCarros = Array.isArray(dados) ? dados.map(normalizarCarro) : [];
        setCarros(listaCarros);
      } catch (err) {
        setErro(err.message || 'Não foi possível carregar os veículos.');
      } finally {
        setCarregando(false);
      }
    };

    buscarCarros();
  }, []);

  useEffect(() => {
    if (location.hash === '#contato' || location.hash === '#modelos') {
      const idSecao = location.hash.slice(1);
      setTimeout(() => {
        const secao = document.getElementById(idSecao);
        if (secao) {
          secao.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname, location.hash]);

  const termoBusca = busca.toLowerCase().trim();

  const carrosFiltrados = carros
    .filter((carro) => {
      const correspondeCategoria =
        categoriaAtiva === 'TODOS' || carro.categoria === categoriaAtiva;

      let correspondeBusca = true;

      if (termoBusca !== '') {
        const textoVeiculo = `${carro.titulo} ${carro.marca} ${carro.subtitulo}`.toLowerCase();

        if (termoBusca.length === 1) {
          correspondeBusca = textoVeiculo
            .split(/\s+/)
            .some((palavra) => palavra.startsWith(termoBusca));
        } else {
          correspondeBusca = textoVeiculo.includes(termoBusca);
        }
      }

      return correspondeCategoria && correspondeBusca;
    })
    .sort((a, b) => {
      if (ordenacao === 'menor-preco') {
        return a.precoNumerico - b.precoNumerico;
      }
      if (ordenacao === 'maior-preco') {
        return b.precoNumerico - a.precoNumerico;
      }
      return 0;
    });

  const destaquesMarcados = carros.filter((carro) => carro.destaque);
  const carrosDestaque = (
    destaquesMarcados.length > 0 ? destaquesMarcados : carros
  ).slice(0, 3);

  const handleSelecionarCarro = (carro) => {
    navigate(`/veiculo/${carro.id}`);
  };

  const handleVoltarEstoque = () => {
    navigate('/estoque');
  };

  const handleSolicitarProposta = (proposta) => {
    setPropostaSelecionada(proposta);
    navigate('/#contato');
  };

  return (
    <div className="container">
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <DestaquePrincipal />
              <ModelosDestaque
                carros={carrosDestaque}
                totalCarros={carros.length}
                carregando={carregando}
                erro={erro}
                aoSelecionarCarro={handleSelecionarCarro}
              />
              <SecaoContato
                carros={carros}
                propostaSelecionada={propostaSelecionada}
              />
            </>
          }
        />

        <Route
          path="/estoque"
          element={
            <PaginaEstoque
              carros={carrosFiltrados}
              totalCarros={carros.length}
              carregando={carregando}
              erro={erro}
              busca={busca}
              setBusca={setBusca}
              categoriaAtiva={categoriaAtiva}
              setCategoriaAtiva={setCategoriaAtiva}
              ordenacao={ordenacao}
              setOrdenacao={setOrdenacao}
              aoSelecionarCarro={handleSelecionarCarro}
            />
          }
        />

        <Route
          path="/veiculo/:id"
          element={
            <PaginaDetalhes
              carros={carros}
              carregando={carregando}
              aoVoltar={handleVoltarEstoque}
              aoSolicitarProposta={handleSolicitarProposta}
            />
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;