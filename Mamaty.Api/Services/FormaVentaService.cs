using Mamaty.Api.DTOs.FormasVenta;
using Mamaty.Api.Models.Entities;
using Mamaty.Api.Repositories.Interfaces;
using Mamaty.Api.Results;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Services;

public class FormaVentaService : IFormaVentaService
{
    private readonly IFormaVentaRepository _formaVentaRepository;

    public FormaVentaService(IFormaVentaRepository formaVentaRepository)
    {
        _formaVentaRepository = formaVentaRepository;
    }

    public async Task<ResultadoOperacion<List<FormaVentaRespuestaDto>>> ObtenerTodasAsync()
    {
        var formasVenta = await _formaVentaRepository.ObtenerTodasAsync();

        var resultado = formasVenta.Select(f => new FormaVentaRespuestaDto
        {
            Id = f.Id,
            Nombre = f.Nombre,
            Descripcion = f.Descripcion,
            Activa = f.Activa
        }).ToList();

        return ResultadoOperacion<List<FormaVentaRespuestaDto>>.Correcto(resultado);
    }

    public async Task<ResultadoOperacion<FormaVentaRespuestaDto>> ObtenerPorIdAsync(int id)
    {
        if (id <= 0)
        {
            return ResultadoOperacion<FormaVentaRespuestaDto>.Fallido(
                "El identificador de la forma de venta no es válido.");
        }

        var formaVenta = await _formaVentaRepository.ObtenerPorIdAsync(id);

        if (formaVenta == null)
        {
            return ResultadoOperacion<FormaVentaRespuestaDto>.Fallido(
                "No se encontró la forma de venta.");
        }

        var resultado = new FormaVentaRespuestaDto
        {
            Id = formaVenta.Id,
            Nombre = formaVenta.Nombre,
            Descripcion = formaVenta.Descripcion,
            Activa = formaVenta.Activa
        };

        return ResultadoOperacion<FormaVentaRespuestaDto>.Correcto(resultado);
    }

    public async Task<ResultadoOperacion<bool>> CrearAsync(FormaVentaDto dto)
    {
        var nombre = dto.Nombre.Trim();

        if (await _formaVentaRepository.ExisteNombreAsync(nombre))
        {
            return ResultadoOperacion<bool>.Fallido(
                "Ya existe una forma de venta con ese nombre.");
        }

        var formaVenta = new FormaVenta
        {
            Nombre = nombre,
            Descripcion = dto.Descripcion?.Trim(),
            Activa = dto.Activa
        };

        await _formaVentaRepository.AgregarAsync(formaVenta);
        await _formaVentaRepository.GuardarCambiosAsync();

        return ResultadoOperacion<bool>.Correcto(
            true,
            "Forma de venta creada correctamente.");
    }

    public async Task<ResultadoOperacion<bool>> ActualizarAsync(
        int id,
        FormaVentaDto dto)
    {
        if (id <= 0)
        {
            return ResultadoOperacion<bool>.Fallido(
                "El identificador de la forma de venta no es válido.");
        }

        var formaVenta = await _formaVentaRepository.ObtenerPorIdAsync(id);

        if (formaVenta == null)
        {
            return ResultadoOperacion<bool>.Fallido(
                "No se encontró la forma de venta.");
        }

        var nombre = dto.Nombre.Trim();

        if (await _formaVentaRepository.ExisteOtraConNombreAsync(nombre, id))
        {
            return ResultadoOperacion<bool>.Fallido(
                "Ya existe otra forma de venta con ese nombre.");
        }

        formaVenta.Nombre = nombre;
        formaVenta.Descripcion = dto.Descripcion?.Trim();
        formaVenta.Activa = dto.Activa;

        await _formaVentaRepository.GuardarCambiosAsync();

        return ResultadoOperacion<bool>.Correcto(
            true,
            "Forma de venta actualizada correctamente.");
    }

    public async Task<ResultadoOperacion<bool>> EliminarAsync(int id)
    {
        if (id <= 0)
        {
            return ResultadoOperacion<bool>.Fallido(
                "El identificador de la forma de venta no es válido.");
        }

        var formaVenta = await _formaVentaRepository.ObtenerPorIdAsync(id);

        if (formaVenta == null)
        {
            return ResultadoOperacion<bool>.Fallido(
                "No se encontró la forma de venta.");
        }

        await _formaVentaRepository.EliminarAsync(formaVenta);
        await _formaVentaRepository.GuardarCambiosAsync();

        return ResultadoOperacion<bool>.Correcto(
            true,
            "Forma de venta eliminada correctamente.");
    }
}