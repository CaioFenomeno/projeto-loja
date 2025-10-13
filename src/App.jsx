import React from "react";
import styled from "styled-components";
import CardProduto from "./components/CardProduto";

const produtos = [
  { nome: "Camisa", preco: 59.9 },
  { nome: "Calça", preco: 120.0 },
  { nome: "Tênis", preco: 250.5 },
  { nome: "Boné", preco: 39.9 },
];

function App() {
  return (
    <Container>
      {produtos.map((produto, index) => (
        <CardProduto key={index} nome={produto.nome} preco={produto.preco} />
      ))}
    </Container>
  );
}

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 20px;
  gap: 10px;
`;

export default App;
