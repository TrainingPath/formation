// essai 0
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 1
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 2
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 3
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 4
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 5
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 6
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 7
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 8
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 9
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 10
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 11
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 12
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 13
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 14
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 15
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 16
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 17
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 18
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 19
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 20
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 21
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 22
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 23
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 24
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 25
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 26
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 27
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 28
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 29
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 30
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 31
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 32
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 33
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 34
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 35
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 36
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 37
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 38
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 39
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 40
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 41
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 42
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 43
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 44
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 45
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 46
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 47
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 48
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 49
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 50
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 51
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 52
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 53
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 54
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 55
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 56
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 57
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 58
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 59
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 60
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 61
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 62
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 63
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 64
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 65
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 66
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 67
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 68
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 69
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 70
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 71
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 72
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 73
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 74
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 75
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 76
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 77
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 78
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
===
// essai 79
// pom : web, security, test, security-test
// SecuriteConfig.java
@Configuration @EnableMethodSecurity public class SecuriteConfig { @Bean SecurityFilterChain chaine(HttpSecurity http) throws Exception { http.csrf(c -> c.disable()).authorizeHttpRequests(a -> a.anyRequest().authenticated()).httpBasic(Customizer.withDefaults()); return http.build(); }
@Bean UserDetailsService gens() { return new InMemoryUserDetailsManager(User.withUsername("bareme").password("{noop}31").roles("ADMIN").build(), User.withUsername("vendeur").password("{noop}v").roles("VENDEUR").build()); } }
// Gestion.java
@RestController public class Gestion { @PreAuthorize("hasRole('ADMIN')") @PostMapping("/gestion/promouvoir/{id}") public String promouvoir(@PathVariable Long id) { return "promu"; } }
// GestionTest.java
@SpringBootTest @AutoConfigureMockMvc class GestionTest { @Autowired MockMvc mockMvc;
@Test @WithMockUser(roles = "VENDEUR")
void unVendeurNePromeutPas()
    throws Exception {
  mockMvc.perform(
      post("/gestion/promouvoir/1")
        .with(csrf()))
    .andExpect(status().isForbidden());
}
}
// console
couleur(GestionTest.class);
