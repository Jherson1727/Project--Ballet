using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BalletApi.Models;

[Table("vestuarios")]
public class Vestuario
{
    [Column("id")]
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    [Column("nombre")]
    public string Nombre { get; set; } = string.Empty;

    [Column("descripcion")]
    public string? Descripcion { get; set; }

    [MaxLength(10)]
    [Column("talla")]
    public string? Talla { get; set; }

    [Required]
    [MaxLength(10)]
    [Column("genero")]
    public string Genero { get; set; } = "Unisex";

    [Column("cantidad_total")]
    public int CantidadTotal { get; set; } = 1;

    [Column("cantidad_disponible")]
    public int CantidadDisponible { get; set; } = 1;

    [MaxLength(255)]
    [Column("imagen")]
    public string? Imagen { get; set; }

    [Column("creado_en")]
    public DateTime CreadoEn { get; set; } = DateTime.UtcNow;

    // Navigation
    public ICollection<Prestamo> Prestamos { get; set; } = new List<Prestamo>();
}
