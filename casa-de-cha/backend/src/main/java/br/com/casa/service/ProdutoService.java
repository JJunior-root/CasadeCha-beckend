package br.com.casa.service;

import br.com.casa.model.Produto;
import br.com.casa.repository.ProdutoRepository; // Adicione esta linha
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProdutoService {
    private final ProdutoRepository repository;

    public ProdutoService(ProdutoRepository repository) {
        this.repository = repository;
    }
    // ... resto do seu código
}