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

@WebMvcTest(LivreController.class)
class LivrePostTest {
    @Autowired MockMvc mvc;
    @MockitoBean CatalogueService service;
    @Test void post_valide() throws Exception {
mvc.perform(post("/api/livres")                                  // on simule POST /api/livres
       .contentType(MediaType.APPLICATION_JSON)                 // on précise que le corps est du JSON
       .content("{\"titre\":\"Dune\",\"auteur\":\"Herbert\"}"))  // le corps JSON envoyé
   .andExpect(status().isCreated());                            // on attend un 201 Created
    }
    @Test void post_sansTitre() throws Exception {
// Et le cas invalide (leçon 12 en action) :
mvc.perform(post("/api/livres")                                  // POST avec un corps incomplet
       .contentType(MediaType.APPLICATION_JSON)                 // toujours du JSON
       .content("{\"auteur\":\"Herbert\"}"))          // titre manquant !
   .andExpect(status().isBadRequest());                         // on attend un 400 Bad Request
    }
}
