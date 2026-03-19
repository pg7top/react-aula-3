import styled from "styled-components"; 

const Titulo = styled.h1`
  color: #2da9f3;
  font-size: 32px;
  padding: 32px 0;
  text-align: center;
  margin: 0;       /* remove margem padrão do h1 */
`;

const Campo = styled.div`
  background: #303741;
  border-radius: 16px;
  padding: 16px;
`;

const Conteudo = styled.div`
  background: #3b424c;
  border-radius: 16px;
  margin-bottom: 16px;
  padding: 16px;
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
  object-fit: cover; /*A imagem preencha todo o espaço Sem distorcer corta se necessário*/
`;

const ConteudoNome = styled.div`
  color: #2ca8f2;
  font-weight: 600;
`;

const ConteudoDescricao = styled.div`
  margin-top: 16px;
  text-align: justify;
`;


export function Rotas() {
    return (
        <>
        <Titulo>Mergulhando no React!</Titulo>

        <Campo>
            <Conteudo>
                <ConteudoTopo>
                    <ConteudoFoto src="/src/assets/pessoa1.jpg" alt="avatar" />
                    <ConteudoNome>@pessoa1</ConteudoNome>
                </ConteudoTopo>

                <ConteudoDescricao>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                </ConteudoDescricao>
                </Conteudo>

                            <Conteudo>
                <ConteudoTopo>
                    <ConteudoFoto src="/src/assets/pessoa2.jpg" alt="avatar" />
                    <ConteudoNome>@pessoa2</ConteudoNome>
                </ConteudoTopo>

                <ConteudoDescricao>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                </ConteudoDescricao>
                </Conteudo>

                            <Conteudo>
                <ConteudoTopo>
                    <ConteudoFoto src="/src/assets/pessoa3.jpg" alt="avatar" />
                    <ConteudoNome>@pessoa3</ConteudoNome>
                </ConteudoTopo>

                <ConteudoDescricao>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                </ConteudoDescricao>
                </Conteudo>
        </Campo>
        </>
  );

}

