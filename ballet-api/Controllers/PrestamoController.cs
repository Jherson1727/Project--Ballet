using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using BalletApi.Data;
using BalletApi.Models;

namespace BalletApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class PrestamoController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public PrestamoController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET api/prestamo
    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll()
    {
        var prestamos = await _context.Prestamos
            .Include(p => p.Bailarin)
            .Include(p => p.Vestuario)
            .Include(p => p.Funcion)
            .Select(p => new
            {
                p.Id,
                p.BailarinId,
                BailarinNombre = p.Bailarin!.Nombre,
                p.VestuarioId,
                VestuarioNombre = p.Vestuario!.Nombre,
                p.FuncionId,
                FuncionNombre = p.Funcion!.Nombre,
                p.FechaSolicitud,
                p.FechaDevolucion,
                p.Estado,
                p.Observaciones
            })
            .ToListAsync();
        return Ok(prestamos);
    }

    // GET api/prestamo/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var p = await _context.Prestamos
            .Include(p => p.Bailarin)
            .Include(p => p.Vestuario)
            .Include(p => p.Funcion)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (p == null) return NotFound();
        return Ok(p);
    }

    // GET api/prestamo/bailarin/{bailarinId}
    [HttpGet("bailarin/{bailarinId}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetByBailarin(int bailarinId)
    {
        var prestamos = await _context.Prestamos
            .Where(p => p.BailarinId == bailarinId)
            .Include(p => p.Vestuario)
            .Include(p => p.Funcion)
            .Select(p => new
            {
                p.Id,
                p.BailarinId,
                p.VestuarioId,
                VestuarioNombre = p.Vestuario!.Nombre,
                p.FuncionId,
                FuncionNombre = p.Funcion!.Nombre,
                p.FechaSolicitud,
                p.FechaDevolucion,
                p.Estado,
                p.Observaciones
            })
            .ToListAsync();
        return Ok(prestamos);
    }

    // POST api/prestamo
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] PrestamoDto dto)
    {
        // Verificar disponibilidad del vestuario
        var vestuario = await _context.Vestuarios.FindAsync(dto.VestuarioId);
        if (vestuario == null) return BadRequest(new { message = "Vestuario no encontrado" });
        if (vestuario.CantidadDisponible <= 0)
            return BadRequest(new { message = "Vestuario sin unidades disponibles" });

        var prestamo = new Prestamo
        {
            BailarinId = dto.BailarinId,
            VestuarioId = dto.VestuarioId,
            FuncionId = dto.FuncionId,
            Observaciones = dto.Observaciones,
            Estado = "pendiente"
        };

        _context.Prestamos.Add(prestamo);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = prestamo.Id }, prestamo);
    }

    // PATCH api/prestamo/{id}/estado
    [HttpPatch("{id}/estado")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateEstado(int id, [FromBody] EstadoDto dto)
    {
        var prestamo = await _context.Prestamos
            .Include(p => p.Vestuario)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (prestamo == null) return NotFound();

        var estadoAnterior = prestamo.Estado;
        prestamo.Estado = dto.Estado;

        // Actualizar cantidad disponible del vestuario
        var vestuario = prestamo.Vestuario!;
        if (dto.Estado == "aprobado" && estadoAnterior == "pendiente")
            vestuario.CantidadDisponible = Math.Max(0, vestuario.CantidadDisponible - 1);
        else if (dto.Estado == "devuelto" && estadoAnterior != "devuelto")
        {
            vestuario.CantidadDisponible += 1;
            prestamo.FechaDevolucion = DateTime.UtcNow;
        }

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // DELETE api/prestamo/{id}
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var p = await _context.Prestamos.FindAsync(id);
        if (p == null) return NotFound();
        _context.Prestamos.Remove(p);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}

public class PrestamoDto
{
    public int BailarinId { get; set; }
    public int VestuarioId { get; set; }
    public int FuncionId { get; set; }
    public string? Observaciones { get; set; }
}

public class EstadoDto
{
    public string Estado { get; set; } = string.Empty;
}
