using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BalletApi.Models;

[Table("funciones")]
public class Funcion
{
    [Column("id")]
    public int Id { get; set; }

    [Required]
    [MaxLength(150)]
    [Column("nombre")]
    public string Nombre { get; set; } = string.Empty;

    [Column("fecha")]
    public DateTime Fecha { get; set; }

    [MaxLength(150)]
    [Column("lugar")]
    public string? Lugar { get; set; }

    [Column("descripcion")]
    public string? Descripcion { get; set; }

    [Column("creado_en")]
    public DateTime CreadoEn { get; set; } = DateTime.UtcNow;

    // Navigation
    public ICollection<Prestamo> Prestamos { get; set; } = new List<Prestamo>();
}
