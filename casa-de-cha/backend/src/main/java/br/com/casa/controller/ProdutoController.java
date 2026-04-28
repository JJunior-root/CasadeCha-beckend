package br.com.casa.controller;

import br.com.casa.model.Produto;
import br.com.casa.service.ProdutoService;
import org.springframework.web.bind.annotation.*;
import java.util.List; // Faltava esse!

@RestController
@RequestMapping("/produtos")
@CrossOrigin
public class ProdutoController {
    // ... seu código
}