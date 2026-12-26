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

class CatalogueServiceTest {                                      // classe de test du service

    LivreRepository repoFactice = mock(LivreRepository.class);   // Mockito : un FAUX repository
    CatalogueService service = new CatalogueService(repoFactice);  // service testé, construit à la main

    @Test                                                        // @Test = méthode de test (JUnit l'exécute)
    void parId_leveExceptionSiAbsent() {                          // le nom décrit le scénario testé
        when(repoFactice.findById(99L)).thenReturn(Optional.empty());  // le faux : pour 99, renvoie une boîte vide

        assertThrows(LivreIntrouvableException.class,             // on vérifie que l'exception attendue…
                     () -> service.parId(99L));                   // …est bien levée par cet appel
    }                                                            // fin du test
}                                                                // fin de la classe
