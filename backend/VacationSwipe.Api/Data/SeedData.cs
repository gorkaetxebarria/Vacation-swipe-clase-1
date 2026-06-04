using VacationSwipe.Api.Models;

namespace VacationSwipe.Api.Data;

public static class SeedData
{
    public static void Initialize(AppDbContext context)
    {
        if (context.Destinations.Any()) return;

        context.Destinations.AddRange(
            new Destination
            {
                Name = "Isla WiFi Gratis",
                Emoji = "🏝️",
                Tagline = "Donde siempre tienes 5 barras",
                Climate = "tropical",
                Vibe = "relax",
                FunFact = "El router funciona con cocos"
            },
            new Destination
            {
                Name = "Monte Fin de Semana Largo",
                Emoji = "🏔️",
                Tagline = "Aquí todos los días son viernes",
                Climate = "templado",
                Vibe = "aventura",
                FunFact = "Los despertadores están prohibidos por ley"
            },
            new Destination
            {
                Name = "Aldea Sin Reuniones",
                Emoji = "🏘️",
                Tagline = "Decir 'esto podía haber sido un email' está prohibido",
                Climate = "mediterráneo",
                Vibe = "relax",
                FunFact = "Las salas de conferencias se convirtieron en siestódromos"
            },
            new Destination
            {
                Name = "Ciudad del Café Infinito",
                Emoji = "☕",
                Tagline = "Las fuentes públicas sirven café cold brew",
                Climate = "urbano",
                Vibe = "fiesta",
                FunFact = "Dormir está bien, pero es opcional"
            },
            new Destination
            {
                Name = "Volcán Deploy-a-Producción",
                Emoji = "🌋",
                Tagline = "Vive al límite (literalmente)",
                Climate = "extremo",
                Vibe = "aventura",
                FunFact = "Cada erupción es un deploy sin rollback"
            },
            new Destination
            {
                Name = "Playa del Código Limpio",
                Emoji = "🏖️",
                Tagline = "Donde todos los PRs se aprueban a la primera",
                Climate = "tropical",
                Vibe = "relax",
                FunFact = "La arena está hecha de punto y comas reciclados"
            },
            new Destination
            {
                Name = "Selva de la Daily Corta",
                Emoji = "🌴",
                Tagline = "Las dailies duran 30 segundos máximo",
                Climate = "tropical",
                Vibe = "aventura",
                FunFact = "Los monos hacen mejor Scrum que tu equipo"
            },
            new Destination
            {
                Name = "Glaciar Inbox Zero",
                Emoji = "🧊",
                Tagline = "0 emails sin leer, garantizado",
                Climate = "polar",
                Vibe = "relax",
                FunFact = "Los emails se congelan al llegar y nunca se descongelan"
            },
            new Destination
            {
                Name = "Desierto Sin Bugs",
                Emoji = "🏜️",
                Tagline = "Aquí los bugs se corrigen solos",
                Climate = "árido",
                Vibe = "aventura",
                FunFact = "Los cactus dan sombra y también hacen code review"
            },
            new Destination
            {
                Name = "Archipiélago Sin Jira",
                Emoji = "🏝️",
                Tagline = "¿Gestión de proyectos? ¿Qué es eso?",
                Climate = "tropical",
                Vibe = "fiesta",
                FunFact = "Los tickets se escriben en la arena y la marea los borra"
            }
        );

        context.SaveChanges();
    }
}
