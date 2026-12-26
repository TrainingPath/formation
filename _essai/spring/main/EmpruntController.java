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
@RequestMapping("/api/emprunts")
public class EmpruntController {
    public record Demande(@NotNull Long membreId, @NotNull Long livreId) {}
    private final EmpruntService service;
    public EmpruntController(EmpruntService service) { this.service = service; }
    @PostMapping public ResponseEntity<EmpruntDto> emprunter(@Valid @RequestBody Demande d) {
        return ResponseEntity.status(201).body(service.emprunter(d.membreId(), d.livreId()));
    }
}
