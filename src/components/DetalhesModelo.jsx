import { useState, useEffect } from 'react';

const CORES_PADRAO = [
  { nome: 'Preto Obsidiana', hex: '#14161a', preco: 0 },
  { nome: 'Branco Alpino', hex: '#f3f4f6', preco: 15000 },
  { nome: 'Vermelho Corsa', hex: '#ff1a24', preco: 25000 }
];

const OPCIONAIS_PADRAO = [
  {
    id: 'pacote-track',
    nome: 'Pacote Track & Performance',
    descricao: 'Freios de alta resistência e acerto esportivo de suspensão.',
    preco: 28000
  },
  {
    id: 'som-premium',
    nome: 'Sistema de Som Surround Premium',
    descricao: 'Áudio de alta fidelidade com isolamento acústico reforçado.',
    preco: 12000
  },
  {
    id: 'interior-carbono',
    nome: 'Acabamento Interno em Fibra de Carbono',
    descricao: 'Detalhes exclusivos no console, painel e soleiras.',
    preco: 18500
  }
];

const parsePreco = (valor) => {
  if (typeof valor === 'number') return Number.isFinite(valor) ? valor : 0;
  if (typeof valor === 'string') {
    const limpo = valor.replace(/[^\d,-]/g, '').replace(',', '.');
    const num = Number(limpo);
    return Number.isFinite(num) ? num : 0;
  }
  return 0;
};

const formatarMoeda = (valor) =>
  Number(valor || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

const DetalhesModelo = (props) => {
  const carro = props.carro;

  const coresDisponiveis =
    Array.isArray(carro?.cores) && carro.cores.length > 0
      ? carro.cores
      : CORES_PADRAO;

  const opcionaisDisponiveis =
    Array.isArray(carro?.opcionais) && carro.opcionais.length > 0
      ? carro.opcionais
      : OPCIONAIS_PADRAO;

  const [corSelecionada, setCorSelecionada] = useState(coresDisponiveis[0]);
  const [opcionaisSelecionados, setOpcionaisSelecionados] = useState([]);
  const [propostaEnviada, setPropostaEnviada] = useState(false);

  useEffect(() => {
    const novasCores =
      Array.isArray(carro?.cores) && carro.cores.length > 0
        ? carro.cores
        : CORES_PADRAO;
    setCorSelecionada(novasCores[0]);
    setOpcionaisSelecionados([]);
    setPropostaEnviada(false);
  }, [carro?.id]);

  if (!carro) {
    return null;
  }

  const toggleOpcional = (idOpcional) => {
    setPropostaEnviada(false);
    setOpcionaisSelecionados((prev) =>
      prev.includes(idOpcional)
        ? prev.filter((item) => item !== idOpcional)
        : [...prev, idOpcional]
    );
  };

  const precoBase =
    carro.precoNumerico !== undefined
      ? parsePreco(carro.precoNumerico)
      : parsePreco(carro.preco);

  const precoCor = parsePreco(corSelecionada?.preco);
  const totalOpcionais = opcionaisDisponiveis
    .filter((op) => opcionaisSelecionados.includes(op.id))
    .reduce((soma, op) => soma + parsePreco(op.preco), 0);

  const valorTotal = precoBase + precoCor + totalOpcionais;
  const imagemExibida = corSelecionada?.imagem || carro.imagem;

  const handleSolicitarProposta = () => {
    setPropostaEnviada(true);
    const acaoProposta = props.aoSolicitarProposta || props.onSolicitarProposta;
    if (typeof acaoProposta === 'function') {
      acaoProposta({
        carro,
        cor: corSelecionada,
        opcionaisIds: opcionaisSelecionados,
        valorTotal
      });
    }
  };

  return (
    <section className="secao-detalhes">
      <div className="container">
        {typeof props.aoVoltar === 'function' && (
          <button
            type="button"
            className="botao-voltar"
            onClick={props.aoVoltar}
          >
            ← VOLTAR
          </button>
        )}

        <div className="grade-detalhes">
          <div className="coluna-apresentacao">
            <div className="moldura-imagem-detalhe">
              <img
                src={imagemExibida}
                alt={`${carro.titulo || carro.modelo} - ${corSelecionada?.nome || ''}`}
                className="imagem-detalhe"
              />
              {carro.tag && <span className="tag-cartao">{carro.tag}</span>}
            </div>

            <div className="cabecalho-detalhe">
              {carro.marca && <span className="marca-detalhe">{carro.marca}</span>}
              <h1 className="titulo-detalhe">{carro.titulo || carro.modelo}</h1>
              {carro.subtitulo && (
                <p className="subtitulo-detalhe">{carro.subtitulo}</p>
              )}
              {carro.descricao && (
                <p className="descricao-detalhe">{carro.descricao}</p>
              )}
            </div>

            <div className="ficha-tecnica">
              <h2 className="titulo-bloco-detalhe">FICHA TÉCNICA</h2>
              <div className="grade-ficha-tecnica">
                <div className="item-ficha">
                  <span className="rotulo-ficha">POTÊNCIA</span>
                  <span className="valor-ficha">
                    {carro.especificacoes?.potencia || carro.potencia || '—'}
                  </span>
                </div>
                <div className="item-ficha">
                  <span className="rotulo-ficha">0–100 KM/H</span>
                  <span className="valor-ficha">
                    {carro.especificacoes?.zeroACem || carro.aceleracao || carro.zeroA100 || '—'}
                  </span>
                </div>
                <div className="item-ficha">
                  <span className="rotulo-ficha">CÂMBIO</span>
                  <span className="valor-ficha">
                    {carro.especificacoes?.cambio || carro.cambio || '—'}
                  </span>
                </div>
                <div className="item-ficha">
                  <span className="rotulo-ficha">ANO / CATEGORIA</span>
                  <span className="valor-ficha">
                    {[carro.ano, carro.categoria].filter(Boolean).join(' • ') || '—'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <aside className="painel-configurador">
            <span className="rotulo-configuracao">PERSONALIZAÇÃO</span>
            <h2 className="titulo-configurador">CONFIGURADOR</h2>

            <div className="bloco-configurador">
              <div className="cabecalho-configuracao">
                <span className="rotulo-configuracao">COR EXTERNA</span>
                <p className="selecao-atual">
                  Selecionada: <strong>{corSelecionada?.nome}</strong>
                </p>
              </div>

              <div className="lista-cores">
                {coresDisponiveis.map((cor) => {
                  const ativa = corSelecionada?.nome === cor.nome;
                  return (
                    <button
                      key={cor.nome}
                      type="button"
                      className={`item-cor ${ativa ? 'ativo' : ''}`}
                      onClick={() => {
                        setCorSelecionada(cor);
                        setPropostaEnviada(false);
                      }}
                    >
                      <span
                        className="amostra-cor"
                        style={{ backgroundColor: cor.hex }}
                      />
                      <span className="nome-cor">{cor.nome}</span>
                      <span className="preco-cor">
                        {parsePreco(cor.preco) > 0
                          ? `+ ${formatarMoeda(parsePreco(cor.preco))}`
                          : 'Incluso'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bloco-configurador">
              <div className="cabecalho-configuracao">
                <span className="rotulo-configuracao">OPCIONAIS</span>
              </div>

              <div className="lista-opcionais">
                {opcionaisDisponiveis.map((opcional) => {
                  const marcado = opcionaisSelecionados.includes(opcional.id);
                  return (
                    <label
                      key={opcional.id}
                      className={`item-opcional ${marcado ? 'ativo' : ''}`}
                    >
                      <div className="topo-opcional">
                        <div className="checkbox-opcional-grupo">
                          <input
                            type="checkbox"
                            className="checkbox-opcional"
                            checked={marcado}
                            onChange={() => toggleOpcional(opcional.id)}
                          />
                          <span className="nome-opcional">{opcional.nome}</span>
                        </div>
                        <span className="preco-opcional">
                          + {formatarMoeda(opcional.preco)}
                        </span>
                      </div>
                      {opcional.descricao && (
                        <p className="descricao-opcional">{opcional.descricao}</p>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="resumo-configuracao">
              <div className="linha-resumo">
                <span>Valor base do veículo</span>
                <span>{formatarMoeda(precoBase)}</span>
              </div>
              <div className="linha-resumo">
                <span>Cor ({corSelecionada?.nome})</span>
                <span>
                  {precoCor > 0 ? `+ ${formatarMoeda(precoCor)}` : 'Incluso'}
                </span>
              </div>
              <div className="linha-resumo">
                <span>Opcionais ({opcionaisSelecionados.length})</span>
                <span>+ {formatarMoeda(totalOpcionais)}</span>
              </div>
              <div className="linha-total">
                <span>VALOR CONFIGURADO</span>
                <strong className="valor-total-configurado">
                  {formatarMoeda(valorTotal)}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="botao-proposta"
              onClick={handleSolicitarProposta}
            >
              SOLICITAR PROPOSTA
            </button>

            {propostaEnviada && (
              <div className="caixa-confirmacao">
                <span className="selo-confirmacao">CONFIGURAÇÃO PRONTA</span>
                <p className="texto-confirmacao">
                  <strong>{carro.titulo || carro.modelo}</strong> na cor{' '}
                  <strong>{corSelecionada?.nome}</strong> com total de{' '}
                  <strong>{formatarMoeda(valorTotal)}</strong>.
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default DetalhesModelo;