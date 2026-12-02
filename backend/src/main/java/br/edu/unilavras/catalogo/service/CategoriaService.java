package br.edu.unilavras.catalogo.service;

import org.springframework.beans.factory.annotation.Autowired;
import br.edu.unilavras.catalogo.dto.CategoriaRequest;
import br.edu.unilavras.catalogo.dto.CategoriaResponse;
import br.edu.unilavras.catalogo.exception.RecursoNaoEncontradoException;
import br.edu.unilavras.catalogo.exception.RegraNegocioException;
import br.edu.unilavras.catalogo.model.Categoria;
import br.edu.unilavras.catalogo.repository.CategoriaRepository;
import br.edu.unilavras.catalogo.repository.ProdutoRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CategoriaService {
    @Autowired
    private CategoriaRepository categoriaRepository;
    @Autowired
    private ProdutoRepository produtoRepository;

    @Transactional(readOnly = true)
    public List<CategoriaResponse> listar() {
        return categoriaRepository.findAll(Sort.by("nome")).stream()
                .map(CategoriaResponse::de)
                .toList();
    }

    @Transactional(readOnly = true)
    public CategoriaResponse buscar(Long id) {
        return CategoriaResponse.de(buscarEntidade(id));
    }

    @Transactional
    public CategoriaResponse criar(CategoriaRequest dados) {
        String nome = dados.nome().trim();
        if (categoriaRepository.existsByNomeIgnoreCase(nome)) {
            throw new RegraNegocioException("Já existe uma categoria com este nome");
        }
        Categoria categoria = categoriaRepository.save(new Categoria(nome, dados.descricao()));
        return CategoriaResponse.de(categoria);
    }

    @Transactional
    public CategoriaResponse atualizar(Long id, CategoriaRequest dados) {
        Categoria categoria = buscarEntidade(id);
        String nome = dados.nome().trim();

        if (categoriaRepository.existsByNomeIgnoreCaseAndIdNot(nome, id)) {
            throw new RegraNegocioException("Já existe uma categoria com este nome");
        }

        categoria.setNome(nome);
        categoria.setDescricao(dados.descricao());
        return CategoriaResponse.de(categoriaRepository.save(categoria));
    }

    @Transactional
    public void excluir(Long id) {
        Categoria categoria = buscarEntidade(id);

        if (produtoRepository.existsByCategoriaId(id)) {
            throw new RegraNegocioException(
                    "Não é possível excluir: existem produtos vinculados a esta categoria");
        }
        categoriaRepository.delete(categoria);
    }

    @Transactional(readOnly = true)
    public Categoria buscarEntidade(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Categoria não encontrada: id " + id));
    }
}
