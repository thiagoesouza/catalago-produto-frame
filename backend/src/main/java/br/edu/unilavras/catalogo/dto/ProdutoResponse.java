package br.edu.unilavras.catalogo.dto;

import br.edu.unilavras.catalogo.model.Produto;

import java.math.BigDecimal;

public record ProdutoResponse(
        Long id,
        String nome,
        String descricao,
        BigDecimal preco,
        Integer estoque,
        CategoriaResponse categoria
) {
    public static ProdutoResponse de(Produto produto) {
        return new ProdutoResponse(
                produto.getId(),
                produto.getNome(),
                produto.getDescricao(),
                produto.getPreco(),
                produto.getEstoque(),
                CategoriaResponse.de(produto.getCategoria())
        );
    }
}
