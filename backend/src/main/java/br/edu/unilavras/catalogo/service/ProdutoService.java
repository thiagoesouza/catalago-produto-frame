package br.edu.unilavras.catalogo.service;

import org.springframework.beans.factory.annotation.Autowired;
import br.edu.unilavras.catalogo.dto.ProdutoRequest;
import br.edu.unilavras.catalogo.dto.ProdutoResponse;
import br.edu.unilavras.catalogo.exception.RecursoNaoEncontradoException;
import br.edu.unilavras.catalogo.model.Categoria;
import br.edu.unilavras.catalogo.model.Produto;
import br.edu.unilavras.catalogo.repository.ProdutoRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProdutoService {
    @Autowired
    private ProdutoRepository produtoRepository;
    @Autowired
    private CategoriaService categoriaService;

    @Transactional(readOnly = true)
    public List<ProdutoResponse> listar(Long categoriaId) {
        List<Produto> produtos = (categoriaId == null)
                ? produtoRepository.findAll(Sort.by("nome"))
                : produtoRepository.findByCategoriaId(categoriaId);

        return produtos.stream().map(ProdutoResponse::de).toList();
    }

    @Transactional(readOnly = true)
    public List<ProdutoResponse> listarAtePreco(BigDecimal precoMaximo) {
        return produtoRepository.buscarAtePreco(precoMaximo).stream()
                .map(ProdutoResponse::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public ProdutoResponse buscar(Long id) {
        return ProdutoResponse.de(buscarEntidade(id));
    }

    @Transactional
    public ProdutoResponse criar(ProdutoRequest dados) {
        Categoria categoria = categoriaService.buscarEntidade(dados.categoriaId());

        Produto produto = new Produto(
                dados.nome().trim(), dados.descricao(), dados.preco(), dados.estoque(), categoria);

        return ProdutoResponse.de(produtoRepository.save(produto));
    }

    @Transactional
    public ProdutoResponse atualizar(Long id, ProdutoRequest dados) {
        Produto produto = buscarEntidade(id);
        Categoria categoria = categoriaService.buscarEntidade(dados.categoriaId());

        produto.setNome(dados.nome().trim());
        produto.setDescricao(dados.descricao());
        produto.setPreco(dados.preco());
        produto.setEstoque(dados.estoque());
        produto.setCategoria(categoria);

        return ProdutoResponse.de(produtoRepository.save(produto));
    }

    @Transactional
    public void excluir(Long id) {
        produtoRepository.delete(buscarEntidade(id));
    }

    private Produto buscarEntidade(Long id) {
        return produtoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Produto não encontrado: id " + id));
    }
}
