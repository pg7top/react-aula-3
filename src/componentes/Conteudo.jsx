import styled from "styled-components";

const ModeloConteudo = styled.div`
  background: #3b424c;
  border-radius: 16px;
  margin-bottom: 16px;
  padding: 16px;
  transition: filter .2s ease;
  &:hover {
    filter: brightness(1.05);

`;

const ConteudoTopo = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const ConteudoFoto = styled.img`
  border-radius: 100%;
  width: 64px;
  height: 64px;
  object-fit: cover;
`;

const ConteudoNome = styled.div`
  color: #2ca8f2;
  font-weight: 600;
`;

const ConteudoDescricao = styled.div`
  margin-top: 16px;
  text-align: justify;
`;

export function Conteudo({ foto, nome, descricao }) {
  return (
    <ModeloConteudo>
      <ConteudoTopo>
        <ConteudoFoto src={foto} alt="avatar" />
        <ConteudoNome>{nome}</ConteudoNome>
      </ConteudoTopo>

      <ConteudoDescricao>{descricao}</ConteudoDescricao>
    </ModeloConteudo>
  );
}