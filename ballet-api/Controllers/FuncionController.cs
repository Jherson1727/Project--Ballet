using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using BalletApi.Data;
using BalletApi.Models;

namespace BalletApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class FuncionController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public FuncionController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET api/funcion
    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetAll()
    {
        var funciones = await _context.Funciones.ToListAsync();
        return Ok(funciones);
    }

    // GET api/funcion/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var f = await _context.Funciones.FindAsync(id);
        if (f == null) return NotFound();
        return Ok(f);
    }

    // POST api/funcion
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] FuncionDto dto)
    {
        var funcion = new Funcion
        {
            Nombre = dto.Nombre,
            Fecha = dto.Fecha,
            Lugar = dto.Lugar,
            Descripcion = dto.Descripcion
        };
        _context.Funciones.Add(funcion);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = funcion.Id }, funcion);
    }

    // PUT api/funcion/{id}
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, [FromBody] FuncionDto dto)
    {
        var f = await _context.Funciones.FindAsync(id);
        if (f == null) return NotFound();

        f.Nombre = dto.Nombre;
        f.Fecha = dto.Fecha;
        f.Lugar = dto.Lugar;
        f.Descripcion = dto.Descripcion;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // DELETE api/funcion/{id}
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var f = await _context.Funciones.FindAsync(id);
        if (f == null) return NotFound();
        _context.Funciones.Remove(f);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}

public class FuncionDto
{
    public string Nombre { get; set; } = string.Empty;
    public DateTime Fecha { get; set; }
    public string? Lugar { get; set; }
    public string? Descripcion { get; set; }
}
