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

public record EmpruntDto(Long id, String titreLivre, String nomMembre, LocalDate dateEmprunt) {
    public static EmpruntDto depuis(Emprunt e) {
        return new EmpruntDto(e.getId(), e.getLivre().getTitre(), e.getMembre().getNom(), e.getDateEmprunt());
    }
}
