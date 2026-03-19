import styled from "styled-components";

const ModeloCampo = styled.div`
  background: #303741;
  border-radius: 16px;
  padding: 16px;
`;

export function Campo({ children }) {
    return <ModeloCampo>{children}</ModeloCampo>;
}