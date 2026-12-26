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

@Service
public class CatalogueService {
    private final LivreRepository repo;
    public CatalogueService(LivreRepository repo) { this.repo = repo; }
    public List<Livre> tous() { return repo.findAll(); }
    public Livre parId(Long id) { return repo.findById(id).orElseThrow(() -> new LivreIntrouvableException(id)); }
    public Livre ajouter(String titre, String auteur) { return repo.save(new Livre(titre, auteur)); }
}
