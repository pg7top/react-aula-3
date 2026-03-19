import styled from "styled-components";

const ModeloTitulo = styled.h1`
  color: #2da9f3;
  font-size: 32px;  
  padding: 32px 0;
  text-align: center;
  margin: 0;       
`;

export function Titulo({nome}) {
    return <ModeloTitulo>{nome}</ModeloTitulo>;
}
