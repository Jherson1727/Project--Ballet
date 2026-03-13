using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using BalletApi.Data;
using BalletApi.Models;

namespace BalletApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VestuarioController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public VestuarioController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET api/vestuario
    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetAll()
    {
        var vestuarios = await _context.Vestuarios.ToListAsync();
        return Ok(vestuarios);
    }

    // GET api/vestuario/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var v = await _context.Vestuarios.FindAsync(id);
        if (v == null) return NotFound();
        return Ok(v);
    }

    // POST api/vestuario
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] VestuarioDto dto)
    {
        var vestuario = new Vestuario
        {
            Nombre = dto.Nombre,
            Descripcion = dto.Descripcion,
            Talla = dto.Talla,
            Genero = dto.Genero,
            CantidadTotal = dto.CantidadTotal,
            CantidadDisponible = dto.CantidadDisponible,
            Imagen = dto.Imagen
        };
        _context.Vestuarios.Add(vestuario);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = vestuario.Id }, vestuario);
    }

    // PUT api/vestuario/{id}
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, [FromBody] VestuarioDto dto)
    {
        var v = await _context.Vestuarios.FindAsync(id);
        if (v == null) return NotFound();

        v.Nombre = dto.Nombre;
        v.Descripcion = dto.Descripcion;
        v.Talla = dto.Talla;
        v.Genero = dto.Genero;
        v.CantidadTotal = dto.CantidadTotal;
        v.CantidadDisponible = dto.CantidadDisponible;
        v.Imagen = dto.Imagen;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // DELETE api/vestuario/{id}
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var v = await _context.Vestuarios.FindAsync(id);
        if (v == null) return NotFound();
        _context.Vestuarios.Remove(v);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}

public class VestuarioDto
{
    public string Nombre { get; set; } = string.Empty;
    public string? Descripcion { get; set; }
    public string? Talla { get; set; }
    public string Genero { get; set; } = "Unisex";
    public int CantidadTotal { get; set; } = 1;
    public int CantidadDisponible { get; set; } = 1;
    public string? Imagen { get; set; }
}
