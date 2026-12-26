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

@Entity
@Table(name = "emprunts")
public class Emprunt {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "membre_id")
    private Membre membre;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "livre_id")
    private Livre livre;
    @Column(nullable = false)
    private LocalDate dateEmprunt;
    private LocalDate dateRetour;
    protected Emprunt() {}
    public Emprunt(Membre m, Livre l, LocalDate date) { this.membre = m; this.livre = l; this.dateEmprunt = date; }
    public Long getId() { return id; }
    public Membre getMembre() { return membre; }
    public Livre getLivre() { return livre; }
    public LocalDate getDateEmprunt() { return dateEmprunt; }
}
