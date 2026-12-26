using Microsoft.AspNetCore.Mvc;
[ApiController]
[Route("api/jeux")]
public class JeuController : ControllerBase
{
    private readonly ILogger<JeuController> _logger;
    public JeuController(ILogger<JeuController> logger) { _logger = logger; }
    [HttpPost("{id}/location")]
    public IActionResult Louer(int id) { _logger.LogInformation("Location du jeu {Id}", id); return Ok(); }
}
