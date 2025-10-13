import React, { useState } from "react";
import styled from "styled-components";

const CardProduto = ({ nome, preco }) => {
  const [adicionado, setAdicionado] = useState(false);

  const handleClick = () => setAdicionado(!adicionado);

  return (
    <CardConteiner>
      <NomeProduto>{nome}</NomeProduto>
      <PrecoProduto>R$ {preco.toFixed(2)}</PrecoProduto>
      <BotaoAdicionar adicionado={adicionado} onClick={handleClick}>
        {adicionado ? "Adicionado" : "Adicionar ao carrinho"}
      </BotaoAdicionar>
    </CardConteiner>
  );
};

// Styled Components
const CardConteiner = styled.div`
  border: 1px solid #ccc;
  border-radius: 10px;
  padding: 16px;
  max-width: 300px;
  width: 100%;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin: 10px;
  background-color: #fff;
`;

const NomeProduto = styled.h2`
  font-size: 1.2rem;
  margin-bottom: 10px;
`;

const PrecoProduto = styled.p`
  font-size: 1rem;
  margin-bottom: 15px;
  color: #333;
`;

const BotaoAdicionar = styled.button`
  background-color: ${({ adicionado }) => (adicionado ? "#198754" : "#6c757d")};
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    opacity: 0.9;
  }
`;

export default CardProduto;
