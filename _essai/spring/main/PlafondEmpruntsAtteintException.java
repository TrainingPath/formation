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

public class PlafondEmpruntsAtteintException extends RuntimeException {
    public PlafondEmpruntsAtteintException(Long membreId, int plafond) { super("Le membre " + membreId + " a atteint son plafond de " + plafond + " emprunts"); }
}
