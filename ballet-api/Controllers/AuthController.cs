using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BalletApi.Data;
using BalletApi.Models;

namespace BalletApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public AuthController(ApplicationDbContext context)
    {
        _context = context;
    }

    // POST api/auth/login/bailarin
    [HttpPost("login/bailarin")]
    public async Task<IActionResult> LoginBailarin([FromBody] LoginDto model)
    {
        var bailarin = await _context.Bailarines
            .FirstOrDefaultAsync(b => b.Email == model.Email && b.Activo);

        if (bailarin == null)
            return Unauthorized(new { message = "Credenciales inválidas" });

        // Soporta hashes $2y$ (PHP) y $2a$/$2b$ (BCrypt.Net)
        var hash = bailarin.Password.Replace("$2y$", "$2a$");
        if (!BCrypt.Net.BCrypt.Verify(model.Password, hash))
            return Unauthorized(new { message = "Credenciales inválidas" });

        var token = GenerateJwtToken(bailarin.Id.ToString(), bailarin.Email, "Bailarin");

        return Ok(new
        {
            token,
            role = "Bailarin",
            user = new
            {
                bailarin.Id,
                bailarin.Nombre,
                bailarin.Email,
                bailarin.Telefono,
                bailarin.Genero,
                bailarin.Activo
            }
        });
    }

    // POST api/auth/login/admin
    [HttpPost("login/admin")]
    public async Task<IActionResult> LoginAdmin([FromBody] LoginAdminDto model)
    {
        var admin = await _context.Admins
            .FirstOrDefaultAsync(a => a.Usuario == model.Usuario);

        if (admin == null)
            return Unauthorized(new { message = "Credenciales inválidas" });

        // Soporta hashes $2y$ (PHP) y $2a$/$2b$ (BCrypt.Net)
        var hash = admin.Password.Replace("$2y$", "$2a$");
        if (!BCrypt.Net.BCrypt.Verify(model.Password, hash))
            return Unauthorized(new { message = "Credenciales inválidas" });

        var token = GenerateJwtToken(admin.Id.ToString(), admin.Usuario, "Admin");

        return Ok(new
        {
            token,
            role = "Admin",
            user = new
            {
                admin.Id,
                admin.Usuario,
                admin.Nombre
            }
        });
    }

    // POST api/auth/register
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto model)
    {
        if (await _context.Bailarines.AnyAsync(b => b.Email == model.Email))
            return BadRequest(new { message = "El correo ya está registrado" });

        var bailarin = new Bailarin
        {
            Nombre = model.Nombre,
            Email = model.Email,
            Telefono = model.Telefono,
            Genero = model.Genero,
            Password = BCrypt.Net.BCrypt.HashPassword(model.Password),
            Activo = true,
            CreadoEn = DateTime.UtcNow
        };

        _context.Bailarines.Add(bailarin);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Registro exitoso" });
    }

    private string GenerateJwtToken(string id, string email, string role)
    {
        var secret = Environment.GetEnvironmentVariable("JWT_SECRET") ?? "default-secret-key";
        var key = new Microsoft.IdentityModel.Tokens.SymmetricSecurityKey(
            System.Text.Encoding.UTF8.GetBytes(secret));

        var credentials = new Microsoft.IdentityModel.Tokens.SigningCredentials(
            key, Microsoft.IdentityModel.Tokens.SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new System.Security.Claims.Claim("id", id),
            new System.Security.Claims.Claim("email", email),
            new System.Security.Claims.Claim("role", role)
        };

        var token = new System.IdentityModel.Tokens.Jwt.JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddHours(8),
            signingCredentials: credentials);

        return new System.IdentityModel.Tokens.Jwt.JwtSecurityTokenHandler().WriteToken(token);
    }
}

public class LoginDto
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public class LoginAdminDto
{
    public string Usuario { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public class RegisterDto
{
    public string Nombre { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Telefono { get; set; }
    public string Genero { get; set; } = "Otro";
    public string Password { get; set; } = string.Empty;
}
