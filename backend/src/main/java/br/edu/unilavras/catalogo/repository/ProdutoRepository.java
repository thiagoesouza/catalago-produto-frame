package br.edu.unilavras.catalogo.repository;

import br.edu.unilavras.catalogo.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    List<Produto> findByCategoriaId(Long categoriaId);

    boolean existsByCategoriaId(Long categoriaId);

    @Query("SELECT p FROM Produto p WHERE p.preco <= :precoMaximo ORDER BY p.preco")
    List<Produto> buscarAtePreco(@Param("precoMaximo") BigDecimal precoMaximo);
}
