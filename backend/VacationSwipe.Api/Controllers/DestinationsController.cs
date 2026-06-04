using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using VacationSwipe.Api.Data;
using VacationSwipe.Api.Models;

namespace VacationSwipe.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DestinationsController : ControllerBase
{
    private readonly AppDbContext _context;

    public DestinationsController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<List<Destination>>> GetAll()
    {
        return await _context.Destinations.OrderBy(d => d.Id).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Destination>> GetById(int id)
    {
        var destination = await _context.Destinations.FindAsync(id);
        if (destination is null) return NotFound();
        return destination;
    }

    [HttpPost]
    public async Task<ActionResult<Destination>> Create(Destination destination)
    {
        _context.Destinations.Add(destination);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = destination.Id }, destination);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<Destination>> Update(int id, DestinationUpdate updates)
    {
        var destination = await _context.Destinations.FindAsync(id);
        if (destination is null) return NotFound();

        if (updates.Name is not null) destination.Name = updates.Name;
        if (updates.Emoji is not null) destination.Emoji = updates.Emoji;
        if (updates.Tagline is not null) destination.Tagline = updates.Tagline;
        if (updates.Climate is not null) destination.Climate = updates.Climate;
        if (updates.Vibe is not null) destination.Vibe = updates.Vibe;
        if (updates.FunFact is not null) destination.FunFact = updates.FunFact;

        await _context.SaveChangesAsync();
        return destination;
    }
}
