using Microsoft.EntityFrameworkCore;
using VacationSwipe.Api.Data;

var builder = WebApplication.CreateBuilder(args);
var configuredProvider = builder.Configuration["Database:Provider"]?.Trim() ?? "Sqlite";

builder.Services.AddControllers();
builder.Services.AddDbContext<AppDbContext>(options =>
{
    switch (configuredProvider.ToLowerInvariant())
    {
        case "sqlserver":
            var sqlServerConnection =
                builder.Configuration.GetConnectionString("SqlServerConnection")
                ?? builder.Configuration.GetConnectionString("DefaultConnection");

            if (string.IsNullOrWhiteSpace(sqlServerConnection))
            {
                throw new InvalidOperationException("Connection string 'SqlServerConnection' is not configured.");
            }

            options.UseSqlServer(sqlServerConnection);
            break;

        case "sqlite":
            var sqliteConnection = builder.Configuration.GetConnectionString("SqliteConnection");

            if (string.IsNullOrWhiteSpace(sqliteConnection))
            {
                throw new InvalidOperationException("Connection string 'SqliteConnection' is not configured.");
            }

            options.UseSqlite(sqliteConnection);
            break;

        case "inmemory":
            options.UseInMemoryDatabase("VacationSwipe");
            break;

        default:
            throw new InvalidOperationException(
                $"Unsupported Database:Provider value '{configuredProvider}'. Use SqlServer, Sqlite, or InMemory.");
    }
});

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();
app.Logger.LogInformation("Database provider: {DatabaseProvider}", configuredProvider);

// Ensure database and seed
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    context.Database.EnsureCreated();
    SeedData.Initialize(context);
}

app.UseCors();
app.MapControllers();

app.Run();
