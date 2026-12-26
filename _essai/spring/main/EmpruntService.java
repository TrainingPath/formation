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
public class EmpruntService {
    private final MembreRepository membreRepo;
    private final LivreRepository livreRepo;
    private final EmpruntRepository empruntRepo;
    private final int maxEmprunts = 5;
    public EmpruntService(MembreRepository m, LivreRepository l, EmpruntRepository e) { membreRepo = m; livreRepo = l; empruntRepo = e; }
    public EmpruntDto emprunter(Long membreId, Long livreId) {
        Membre m = membreRepo.findById(membreId).orElseThrow(() -> new MembreIntrouvableException(membreId));
        long enCours = empruntRepo.countByMembreIdAndDateRetourIsNull(membreId);
        if (enCours >= maxEmprunts) throw new PlafondEmpruntsAtteintException(membreId, maxEmprunts);
        Livre l = livreRepo.findById(livreId).orElseThrow(() -> new LivreIntrouvableException(livreId));
        if (!l.isDisponible()) throw new LivreIndisponibleException(livreId);
        l.setDisponible(false);
        return EmpruntDto.depuis(empruntRepo.save(new Emprunt(m, l, LocalDate.now())));
    }
}
