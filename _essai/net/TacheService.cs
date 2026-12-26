public class TacheService
{
    private readonly IStockageTaches _stockage;              // couche données
    private readonly INotification _notification;           // service de notification
    private readonly ILogger<TacheService> _logger;         // le journal

    public TacheService(IStockageTaches stockage,
                        INotification notification,
                        ILogger<TacheService> logger)
    {
        _stockage = stockage;                               // dépendances injectées
        _notification = notification;
        _logger = logger;
    }

    public Tache? Terminer(int id)
    {
        var tache = _stockage.ParId(id);                    // on cherche la tâche
        if (tache == null)
        {
            // anormal mais géré → Warning, structuré
            _logger.LogWarning("Tentative de terminer la tâche {Id} : introuvable", id);
            return null;
        }

        tache.EstTerminee = true;                           // règle métier : on la termine
        _logger.LogInformation("Tâche {Id} ({Titre}) terminée", id, tache.Titre);  // événement métier

        try
        {
            _notification.Envoyer(tache.Proprietaire, "Tâche terminée !");  // envoi (peut échouer)
        }
        catch (Exception ex)
        {
            // échec secondaire : on LOGGE avec l'exception, on ne casse pas l'action
            _logger.LogError(ex, "Échec de notification pour la tâche {Id}", id);
        }

        return tache;                                       // la terminaison a réussi
    }
}
public class Tache { public int Id { get; set; } public string Titre { get; set; } = ""; public string Proprietaire { get; set; } = ""; public bool EstTerminee { get; set; } }
public interface IStockageTaches { Tache? ParId(int id); }
public interface INotification { void Envoyer(string a, string message); }
