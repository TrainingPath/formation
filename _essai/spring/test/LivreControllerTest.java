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

@WebMvcTest(LivreController.class)      // charge SEULEMENT la couche web (ce contrôleur)
class LivreControllerTest {

    @Autowired MockMvc mvc;                // le faux client HTTP (injecté par Spring)
    @MockitoBean CatalogueService service; // le service réel est remplacé par un faux

    @Test
    void getLivre_renvoie200EtLeJson() throws Exception {        // scénario nominal
        when(service.parId(1L)).thenReturn(new Livre("Dune", "Herbert"));  // le faux service répond un livre

        mvc.perform(get("/api/livres/1"))                        // on simule GET /api/livres/1
           .andExpect(status().isOk())                           // on attend un statut 200
           .andExpect(jsonPath("$.titre").value("Dune"));        // et un JSON dont titre = Dune
    }                                                            // fin du test

    @Test
    void getLivre_renvoie404SiInconnu() throws Exception {       // scénario "introuvable"
        when(service.parId(99L)).thenThrow(new LivreIntrouvableException(99L));  // le faux lève l'exception

        mvc.perform(get("/api/livres/99"))                       // GET /api/livres/99
           .andExpect(status().isNotFound());                    // on attend un 404
    }                                                            // fin du test
}                                                                // fin de la classe
