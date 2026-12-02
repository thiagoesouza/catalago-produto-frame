package br.edu.unilavras.catalogo.config;

import br.edu.unilavras.catalogo.model.Categoria;
import br.edu.unilavras.catalogo.model.Produto;
import br.edu.unilavras.catalogo.repository.CategoriaRepository;
import br.edu.unilavras.catalogo.repository.ProdutoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;

@Configuration
public class DadosIniciais {
    @Bean
    public CommandLineRunner carregarDados(CategoriaRepository categoriaRepository,
                                           ProdutoRepository produtoRepository) {
        return args -> {
            if (categoriaRepository.count() > 0) {
                return;
            }

            Categoria informatica = categoriaRepository.save(
                    new Categoria("Informática", "Computadores, periféricos e acessórios"));
            Categoria escritorio = categoriaRepository.save(
                    new Categoria("Escritório", "Móveis e materiais de escritório"));
            Categoria audio = categoriaRepository.save(
                    new Categoria("Áudio", "Fones, caixas de som e microfones"));

            produtoRepository.save(new Produto("Teclado mecânico",
                    "Teclado mecânico ABNT2 com switches marrons", new BigDecimal("289.90"), 15, informatica));
            produtoRepository.save(new Produto("Mouse sem fio",
                    "Mouse óptico sem fio, 1600 DPI", new BigDecimal("79.90"), 40, informatica));
            produtoRepository.save(new Produto("Cadeira ergonômica",
                    "Cadeira com apoio lombar e braços reguláveis", new BigDecimal("899.00"), 6, escritorio));
            produtoRepository.save(new Produto("Fone de ouvido Bluetooth",
                    "Fone over-ear com cancelamento de ruído", new BigDecimal("349.50"), 0, audio));
        };
    }
}
