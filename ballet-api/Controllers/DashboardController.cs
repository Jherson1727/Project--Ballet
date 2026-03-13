using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using BalletApi.Data;

namespace BalletApi.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public DashboardController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET api/dashboard/stats
    [HttpGet("stats")]
    public async Task<IActionResult> GetStats()
    {
        var totalVestuarios = await _context.Vestuarios.CountAsync();
        var disponibles = await _context.Vestuarios.SumAsync(v => v.CantidadDisponible);
        var enPrestamo = await _context.Prestamos
            .CountAsync(p => p.Estado == "aprobado");
        var pendientes = await _context.Prestamos
            .CountAsync(p => p.Estado == "pendiente");
        var bailarinesActivos = await _context.Bailarines
            .CountAsync(b => b.Activo);

        return Ok(new
        {
            totalCostumes = totalVestuarios,
            availableCostumes = disponibles,
            onLoan = enPrestamo,
            pendingLoans = pendientes,
            activeUsers = bailarinesActivos,
            overdueLoans = 0  // Extendible en el futuro
        });
    }
}
