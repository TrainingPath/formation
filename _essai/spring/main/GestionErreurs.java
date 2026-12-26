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

@RestControllerAdvice
public class GestionErreurs {
    @ExceptionHandler(LivreIntrouvableException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErreurDto livreIntrouvable(LivreIntrouvableException ex) { return new ErreurDto(404, ex.getMessage()); }
    @ExceptionHandler(LivreIndisponibleException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public ErreurDto indisponible(LivreIndisponibleException ex) { return new ErreurDto(409, ex.getMessage()); }
}
