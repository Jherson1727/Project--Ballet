using Microsoft.EntityFrameworkCore;
using BalletApi.Models;

namespace BalletApi.Data;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {
    }

    public DbSet<Admin> Admins { get; set; }
    public DbSet<Bailarin> Bailarines { get; set; }
    public DbSet<Vestuario> Vestuarios { get; set; }
    public DbSet<Funcion> Funciones { get; set; }
    public DbSet<Prestamo> Prestamos { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Admin: unique usuario
        modelBuilder.Entity<Admin>(entity =>
        {
            entity.HasIndex(e => e.Usuario).IsUnique();
        });

        // Bailarin: unique email
        modelBuilder.Entity<Bailarin>(entity =>
        {
            entity.HasIndex(e => e.Email).IsUnique();
        });

        // Vestuario: genero as enum-like string
        modelBuilder.Entity<Vestuario>(entity =>
        {
            entity.Property(e => e.Genero)
                  .HasColumnType("enum('Hombre','Mujer','Unisex')")
                  .HasDefaultValue("Unisex");
        });

        // Bailarin: genero as enum-like string
        modelBuilder.Entity<Bailarin>(entity =>
        {
            entity.Property(e => e.Genero)
                  .HasColumnType("enum('M','F','Otro')")
                  .HasDefaultValue("Otro");
        });

        // Prestamo: estado as enum-like string
        modelBuilder.Entity<Prestamo>(entity =>
        {
            entity.Property(e => e.Estado)
                  .HasColumnType("enum('pendiente','aprobado','rechazado','devuelto')")
                  .HasDefaultValue("pendiente");

            entity.HasOne(p => p.Bailarin)
                  .WithMany(b => b.Prestamos)
                  .HasForeignKey(p => p.BailarinId)
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(p => p.Vestuario)
                  .WithMany(v => v.Prestamos)
                  .HasForeignKey(p => p.VestuarioId)
                  .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(p => p.Funcion)
                  .WithMany(f => f.Prestamos)
                  .HasForeignKey(p => p.FuncionId)
                  .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
