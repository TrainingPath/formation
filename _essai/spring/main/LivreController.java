package be.biblio;
import jakarta.persistence.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/livres")
public class LivreController {
    private final CatalogueService catalogue;
    public LivreController(CatalogueService catalogue) { this.catalogue = catalogue; }
    @GetMapping("/{id}") public Livre un(@PathVariable Long id) { return catalogue.parId(id); }
    @PostMapping public ResponseEntity<Livre> creer(@Valid @RequestBody CreationLivreDto dto) {
        return ResponseEntity.status(201).body(catalogue.ajouter(dto.titre(), dto.auteur()));
    }
}
