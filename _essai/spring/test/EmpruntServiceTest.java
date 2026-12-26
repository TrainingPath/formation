package be.biblio;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import java.time.LocalDate;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

class EmpruntServiceTest {

    MembreRepository membreRepo = mock(MembreRepository.class);
    LivreRepository livreRepo = mock(LivreRepository.class);
    EmpruntRepository empruntRepo = mock(EmpruntRepository.class);

    // le service testé, construit À LA MAIN avec les faux (merci la leçon 2)
    EmpruntService service =
        new EmpruntService(membreRepo, livreRepo, empruntRepo);

    @Test
    void emprunter_leveExceptionSiPlafondAtteint() {
        // ARRANGE : le décor
        Membre m = new Membre("Diallo", "a@b.be");
        when(membreRepo.findById(12L)).thenReturn(Optional.of(m));
        when(empruntRepo.countByMembreIdAndDateRetourIsNull(12L))
            .thenReturn(5L);                        // déjà 5 emprunts en cours

        // ACT + ASSERT : l'exception attendue
        assertThrows(PlafondEmpruntsAtteintException.class,
                     () -> service.emprunter(12L, 3L));

        // ASSERT bonus : RIEN n'a été enregistré
        verify(empruntRepo, never()).save(any());
    }
}
