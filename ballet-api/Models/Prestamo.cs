using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace BalletApi.Models;

[Table("prestamos")]
public class Prestamo
{
    [Column("id")]
    public int Id { get; set; }

    [Column("bailarin_id")]
    public int BailarinId { get; set; }

    [ForeignKey(nameof(BailarinId))]
    public Bailarin? Bailarin { get; set; }

    [Column("vestuario_id")]
    public int VestuarioId { get; set; }

    [ForeignKey(nameof(VestuarioId))]
    public Vestuario? Vestuario { get; set; }

    [Column("funcion_id")]
    public int FuncionId { get; set; }

    [ForeignKey(nameof(FuncionId))]
    public Funcion? Funcion { get; set; }

    [Column("fecha_solicitud")]
    public DateTime FechaSolicitud { get; set; } = DateTime.UtcNow;

    [Column("fecha_devolucion")]
    public DateTime? FechaDevolucion { get; set; }

    [MaxLength(20)]
    [Column("estado")]
    public string Estado { get; set; } = "pendiente";

    [Column("observaciones")]
    public string? Observaciones { get; set; }
}
