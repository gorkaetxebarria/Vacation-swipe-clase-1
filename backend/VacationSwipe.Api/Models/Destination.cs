using System.ComponentModel.DataAnnotations;

namespace VacationSwipe.Api.Models;

public class Destination
{
    [Key]
    public int Id { get; set; }

    [Required]
    public string Name { get; set; } = string.Empty;

    [Required]
    public string Emoji { get; set; } = string.Empty;

    [Required]
    public string Tagline { get; set; } = string.Empty;

    [Required]
    public string Climate { get; set; } = string.Empty;

    [Required]
    public string Vibe { get; set; } = string.Empty;

    public string FunFact { get; set; } = string.Empty;
}
