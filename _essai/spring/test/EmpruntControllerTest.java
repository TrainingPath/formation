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

@WebMvcTest(EmpruntController.class)                             // teste seulement la couche web
class EmpruntControllerTest {
    @Autowired MockMvc mvc;                                     // faux client HTTP
    @MockitoBean EmpruntService service;                       // service simulé

    @Test
    void emprunter_renvoie201() throws Exception {              // scénario nominal
        when(service.emprunter(12L, 3L))                        // quand on emprunte le livre 3 pour le membre 12…
            .thenReturn(new EmpruntDto(1L, "Dune", "Diallo", LocalDate.now()));  // …le faux renvoie ce DTO

        mvc.perform(post("/api/emprunts")                       // simule POST /api/emprunts
               .contentType(MediaType.APPLICATION_JSON)        // corps JSON
               .content("{\"membreId\":12,\"livreId\":3}"))  // le corps envoyé
           .andExpect(status().isCreated())                    // on attend 201
           .andExpect(jsonPath("$.titreLivre").value("Dune")); // et titreLivre = Dune
    }                                                          // fin du test

    @Test
    void emprunter_renvoie409SiIndisponible() throws Exception {  // scénario conflit
        when(service.emprunter(12L, 3L))                        // quand on emprunte…
            .thenThrow(new LivreIndisponibleException(3L));     // …le faux lève l'exception

        mvc.perform(post("/api/emprunts")                       // POST /api/emprunts
               .contentType(MediaType.APPLICATION_JSON)        // corps JSON
               .content("{\"membreId\":12,\"livreId\":3}"))  // le corps
           .andExpect(status().isConflict());                  // on attend 409 Conflict
    }                                                          // fin du test
}                                                              // fin de la classe
