import React from "react";

import styled from "styled-components";


 const CardProduto  = ({nome, preco, adicionado }) => {
    return (
        <cardconteiner>
            <h2>{nome}</h2>
            <p>R$ {preco}</p>
            <BotaoAdicionar adicionado={adicionado}>
                {adicionado ? "Adicionado" : "Adicionar ao carrinho"}
            </BotaoAdicionar>
        </cardconteiner>
    );
};



const  CardConteiner = styled.div`
    border: 1px solid #ccc;
    border-radius: 10px;
    padding: 16px;
    width: 250px;
    text-align: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);`;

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