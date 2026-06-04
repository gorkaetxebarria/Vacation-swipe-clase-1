using Microsoft.EntityFrameworkCore;
using VacationSwipe.Api.Models;

namespace VacationSwipe.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Destination> Destinations => Set<Destination>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Destination>(entity =>
        {
            entity.Property(d => d.Name).HasMaxLength(200);
            entity.Property(d => d.Emoji).HasMaxLength(10);
            entity.Property(d => d.Tagline).HasMaxLength(500);
            entity.Property(d => d.Climate).HasMaxLength(50);
            entity.Property(d => d.Vibe).HasMaxLength(50);
            entity.Property(d => d.FunFact).HasMaxLength(500);
        });
    }
}
