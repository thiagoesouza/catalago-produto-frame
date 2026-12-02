package br.edu.unilavras.catalogo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import br.edu.unilavras.catalogo.config.OpenApiConfig;
import br.edu.unilavras.catalogo.dto.ProdutoRequest;
import br.edu.unilavras.catalogo.dto.ProdutoResponse;
import br.edu.unilavras.catalogo.service.ProdutoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/produtos")
@Tag(name = "Produtos", description = "CRUD de produtos (exige autenticação)")
@SecurityRequirement(name = OpenApiConfig.ESQUEMA_JWT)
public class ProdutoController {
    @Autowired
    private ProdutoService produtoService;

    @GetMapping
    @Operation(summary = "Lista os produtos, com filtro opcional por categoria")
    public List<ProdutoResponse> listar(
            @Parameter(description = "Id da categoria para filtrar (opcional)")
            @RequestParam(required = false) Long categoriaId) {
        return produtoService.listar(categoriaId);
    }

    @GetMapping("/ate-preco/{precoMaximo}")
    @Operation(summary = "Lista os produtos com preço menor ou igual ao valor informado")
    public List<ProdutoResponse> listarAtePreco(@PathVariable BigDecimal precoMaximo) {
        return produtoService.listarAtePreco(precoMaximo);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Busca um produto pelo id")
    public ProdutoResponse buscar(@PathVariable Long id) {
        return produtoService.buscar(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cria um produto")
    public ProdutoResponse criar(@Valid @RequestBody ProdutoRequest dados) {
        return produtoService.criar(dados);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualiza um produto")
    public ProdutoResponse atualizar(@PathVariable Long id, @Valid @RequestBody ProdutoRequest dados) {
        return produtoService.atualizar(id, dados);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Exclui um produto")
    public void excluir(@PathVariable Long id) {
        produtoService.excluir(id);
    }
}
