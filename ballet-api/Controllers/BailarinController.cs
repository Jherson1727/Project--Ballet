using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using BalletApi.Data;
using BalletApi.Models;

namespace BalletApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class BailarinController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public BailarinController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET api/bailarin
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var bailarines = await _context.Bailarines
            .Select(b => new
            {
                b.Id, b.Nombre, b.Email, b.Telefono, b.Genero, b.Activo, b.CreadoEn
            })
            .ToListAsync();
        return Ok(bailarines);
    }

    // GET api/bailarin/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var bailarin = await _context.Bailarines.FindAsync(id);
        if (bailarin == null) return NotFound();
        return Ok(new
        {
            bailarin.Id, bailarin.Nombre, bailarin.Email,
            bailarin.Telefono, bailarin.Genero, bailarin.Activo, bailarin.CreadoEn
        });
    }

    // PUT api/bailarin/{id}
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] BailarinUpdateDto dto)
    {
        var bailarin = await _context.Bailarines.FindAsync(id);
        if (bailarin == null) return NotFound();

        bailarin.Nombre = dto.Nombre;
        bailarin.Telefono = dto.Telefono;
        bailarin.Genero = dto.Genero;
        bailarin.Activo = dto.Activo;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // DELETE api/bailarin/{id}
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var bailarin = await _context.Bailarines.FindAsync(id);
        if (bailarin == null) return NotFound();
        _context.Bailarines.Remove(bailarin);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}

public class BailarinUpdateDto
{
    public string Nombre { get; set; } = string.Empty;
    public string? Telefono { get; set; }
    public string Genero { get; set; } = "Otro";
    public bool Activo { get; set; } = true;
}
