import { useState, useEffect } from "react";
import { montarUrlImagem } from "../App";

const SecaoContato = (props) => {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [modeloInteresse, setModeloInteresse] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [erroValidacao, setErroValidacao] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [dadosEnviados, setDadosEnviados] = useState(null);

  useEffect(() => {
    if (
      props.carros &&
      props.carros.length > 0 &&
      !modeloInteresse &&
      !props.propostaSelecionada
    ) {
      setModeloInteresse(props.carros[0].titulo);
    }
  }, [props.carros, modeloInteresse, props.propostaSelecionada]);

  useEffect(() => {
    if (props.propostaSelecionada) {
      setModeloInteresse(props.propostaSelecionada.modelo);

      const textoOpcionais =
        props.propostaSelecionada.opcionais &&
        props.propostaSelecionada.opcionais.length > 0
          ? props.propostaSelecionada.opcionais.join(', ')
          : 'Nenhum opcional adicional';

      const resumoConfiguracao = [
        `Modelo: ${props.propostaSelecionada.modelo}`,
        `Cor externa: ${props.propostaSelecionada.cor}`,
        `Opcionais: ${textoOpcionais}`,
        `Valor total estimado: ${props.propostaSelecionada.valorTotalFormatado}`,
      ].join('\n');

      setObservacoes(resumoConfiguracao);
      setEnviado(false);
      setErroValidacao('');
    }
  }, [props.propostaSelecionada]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const nomeLimpo = nome.trim();
    const telefoneLimpo = telefone.trim();
    const digitosTelefone = telefoneLimpo.replace(/\D/g, '');

    if (!nomeLimpo || nomeLimpo.length < 3) {
      setErroValidacao('Por favor, informe seu nome completo (mínimo de 3 caracteres).');
      return;
    }

    if (!telefoneLimpo || digitosTelefone.length < 10) {
      setErroValidacao('Por favor, informe um telefone ou WhatsApp válido com DDD.');
      return;
    }

    const primeiroModelo =
      props.carros && props.carros[0] ? props.carros[0].titulo : 'Não informado';

    setErroValidacao('');
    setDadosEnviados({
      nome: nomeLimpo,
      telefone: telefoneLimpo,
      modelo: modeloInteresse || primeiroModelo,
      observacoes: observacoes.trim(),
    });
    setEnviado(true);
  };

  const handleNovaSolicitacao = () => {
    setNome('');
    setTelefone('');
    setModeloInteresse(props.carros && props.carros[0] ? props.carros[0].titulo : '');
    setObservacoes('');
    setErroValidacao('');
    setDadosEnviados(null);
    setEnviado(false);
  };

  const semCarros = !props.carros || props.carros.length === 0;

  return (
    <section className="secao-contato" id="contato">
      <div className="container-contato">
        <div className="caixa-formulario">
          <span className="subtitulo-vermelho">EXPERIÊNCIA EXCLUSIVA</span>
          <h2 className="titulo-contato">BRV MOTORS</h2>

          {enviado && dadosEnviados ? (
            <div className="caixa-confirmacao" role="status" aria-live="polite">
              <span className="selo-confirmacao">SOLICITAÇÃO RECEBIDA</span>
              <h3 className="titulo-confirmacao">
                Obrigado, {dadosEnviados.nome}!
              </h3>
              <p className="texto-confirmacao">
                Recebemos seu interesse no <strong>{dadosEnviados.modelo}</strong>.
                Nossa equipe entrará em contato em breve pelo número{' '}
                <strong>{dadosEnviados.telefone}</strong>.
              </p>

              {dadosEnviados.observacoes && (
                <div className="resumo-confirmacao">
                  <span className="rotulo-resumo-confirmacao">
                    RESUMO ENVIADO
                  </span>
                  <pre className="conteudo-resumo-confirmacao">
                    {dadosEnviados.observacoes}
                  </pre>
                </div>
              )}

              <button
                type="button"
                className="botao-solicitacao"
                onClick={handleNovaSolicitacao}
              >
                ENVIAR NOVA SOLICITAÇÃO
              </button>
            </div>
          ) : (
            <form className="formulario-contato" onSubmit={handleSubmit} noValidate>
              <h3 className="subtitulo-formulario">ATENDIMENTO PERSONALIZADO</h3>
              <p className="descricao-formulario">
                Agende uma visita exclusiva com nossos especialistas ou solicite uma proposta personalizada.
              </p>

              {erroValidacao && (
                <div className="alerta-erro-formulario" role="alert">
                  {erroValidacao}
                </div>
              )}

              <div className="grupo-campo">
                <label htmlFor="contato-nome">NOME COMPLETO</label>
                <input
                  id="contato-nome"
                  type="text"
                  placeholder="Ex: Bruno Viegas"
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                />
              </div>

              <div className="grupo-campo">
                <label htmlFor="contato-telefone">TELEFONE / WHATSAPP</label>
                <input
                  id="contato-telefone"
                  type="tel"
                  placeholder="(67) 99999-9999"
                  value={telefone}
                  onChange={(event) => setTelefone(event.target.value)}
                />
              </div>

              <div className="grupo-campo">
                <label htmlFor="contato-modelo">MODELO DE INTERESSE</label>
                <select
                  id="contato-modelo"
                  value={modeloInteresse}
                  onChange={(event) => setModeloInteresse(event.target.value)}
                  disabled={semCarros}
                >
                  {semCarros ? (
                    <option value="">Carregando modelos...</option>
                  ) : (
                    props.carros.map((carro) => (
                      <option key={carro.id} value={carro.titulo}>
                        {carro.titulo} - {carro.preco}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="grupo-campo">
                <label htmlFor="contato-observacoes">
                  RESUMO DA CONFIGURAÇÃO / OBSERVAÇÕES
                </label>
                <textarea
                  id="contato-observacoes"
                  className="textarea-contato"
                  rows={5}
                  placeholder="Descreva a configuração desejada, melhor horário para atendimento ou dúvidas..."
                  value={observacoes}
                  onChange={(event) => setObservacoes(event.target.value)}
                />
              </div>

              <button type="submit" className="botao-solicitacao">
                ENVIAR SOLICITAÇÃO
              </button>
            </form>
          )}
        </div>

        <div className="caixa-informacoes">
          <div className="bloco-informacao">
            <h4>LOCALIZAÇÃO E ATENDIMENTO</h4>
            <p className="endereco">R. Brasil - 6767, Dourados - MS</p>
            <p className="sub-endereco">CEP 67676-767 - Espaço de atendimento com manobrista.</p>
          </div>

          <div className="bloco-informacao">
            <h4>HORÁRIO DE FUNCIONAMENTO</h4>
            <p>Segunda a Sexta: 09h00 às 19h00</p>
            <p>Sábados: 09h00 às 15h00</p>
            <span className="texto-destaque-vermelho">Atendimento mediante agendamento aos domingos.</span>
          </div>

          <div className="bloco-informacao">
            <h4>CONTATO DIRETO</h4>
            <p>+55 67 6767-6767</p>
            <p>contato@brvmotors.com.br</p>
          </div>

          <div className="grade-selos">
            <div className="cartao-selo">
              <img
                src={montarUrlImagem("insurance.png")}
                alt="Selo de Garantia"
                className="icone-selo"
              />
              <div>
                <strong>GARANTIA EXTENDIDA</strong>
                <p>2 anos de cobertura internacional</p>
              </div>
            </div>

            <div className="cartao-selo">
              <img
                src={montarUrlImagem("delivery-truck.png")}
                alt="Frete Grátis e Rápido"
                className="icone-selo"
              />
              <div>
                <strong>FRETE GRÁTIS E RÁPIDO</strong>
                <p>Envio direto para sua casa com código de rastreamento</p>
              </div>
            </div>

            <div className="cartao-selo">
              <img
                src={montarUrlImagem("loading-arrow.png")}
                alt="Troca Facilitada"
                className="icone-selo"
              />
              <div>
                <strong>TROCA FACILITADA</strong>
                <p>Satisfação garantida ou seu dinheiro de volta em até 30 dias</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecaoContato;