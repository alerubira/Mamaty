
using Mamaty.Api.DTOs.Categorias;
using Mamaty.Api.Models.Entities;
using Mamaty.Api.Repositories.Interfaces;
using Mamaty.Api.Results;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Services;

public class CategoriaService : ICategoriaService
{
    private readonly ICategoriaRepository _categoriaRepository;

    public CategoriaService(ICategoriaRepository categoriaRepository)
    {
        _categoriaRepository = categoriaRepository;
    }

    public async Task<ResultadoOperacion<List<CategoriaRespuestaDto>>> ObtenerTodasAsync()
    {
        var categorias = await _categoriaRepository.ObtenerTodasAsync();

        var resultado = categorias.Select(c => new CategoriaRespuestaDto
        {
            Id = c.Id,
            Nombre = c.Nombre,
            Descripcion = c.Descripcion,
            Activa = c.Activa
        }).ToList();

        return ResultadoOperacion<List<CategoriaRespuestaDto>>.Correcto(
            resultado);
    }

    public async Task<ResultadoOperacion<CategoriaRespuestaDto>> ObtenerPorIdAsync(
        int id)
    {
        if (id <= 0)
        {
            return ResultadoOperacion<CategoriaRespuestaDto>.Fallido(
                "El identificador de la categoría no es válido.");
        }

        var categoria = await _categoriaRepository.ObtenerPorIdAsync(id);

        if (categoria == null)
        {
            return ResultadoOperacion<CategoriaRespuestaDto>.Fallido(
                "No se encontró la categoría.");
        }

        var resultado = new CategoriaRespuestaDto
        {
            Id = categoria.Id,
            Nombre = categoria.Nombre,
            Descripcion = categoria.Descripcion,
            Activa = categoria.Activa
        };

        return ResultadoOperacion<CategoriaRespuestaDto>.Correcto(resultado);
    }

    public async Task<ResultadoOperacion<bool>> CrearAsync(CategoriaDto dto)
    {
        var nombre = dto.Nombre.Trim();

        if (await _categoriaRepository.ExisteNombreAsync(nombre))
        {
            return ResultadoOperacion<bool>.Fallido(
                "Ya existe una categoría con ese nombre.");
        }

        var categoria = new Categoria
        {
            Nombre = nombre,
            Descripcion = dto.Descripcion?.Trim(),
            Activa = dto.Activa
        };

        await _categoriaRepository.AgregarAsync(categoria);
        await _categoriaRepository.GuardarCambiosAsync();

        return ResultadoOperacion<bool>.Correcto(
            true,
            "Categoría creada correctamente.");
    }

    public async Task<ResultadoOperacion<bool>> ActualizarAsync(
        int id,
        CategoriaDto dto)
    {
        if (id <= 0)
        {
            return ResultadoOperacion<bool>.Fallido(
                "El identificador de la categoría no es válido.");
        }

        var categoria = await _categoriaRepository.ObtenerPorIdAsync(id);

        if (categoria == null)
        {
            return ResultadoOperacion<bool>.Fallido(
                "No se encontró la categoría.");
        }

        var nombre = dto.Nombre.Trim();

        if (await _categoriaRepository.ExisteOtraConNombreAsync(nombre, id))
        {
            return ResultadoOperacion<bool>.Fallido(
                "Ya existe otra categoría con ese nombre.");
        }

        categoria.Nombre = nombre;
        categoria.Descripcion = dto.Descripcion?.Trim();
        categoria.Activa = dto.Activa;

        await _categoriaRepository.GuardarCambiosAsync();

        return ResultadoOperacion<bool>.Correcto(
            true,
            "Categoría actualizada correctamente.");
    }

    public async Task<ResultadoOperacion<bool>> EliminarAsync(int id)
    {
        if (id <= 0)
        {
            return ResultadoOperacion<bool>.Fallido(
                "El identificador de la categoría no es válido.");
        }

        var categoria = await _categoriaRepository.ObtenerPorIdAsync(id);

        if (categoria == null)
        {
            return ResultadoOperacion<bool>.Fallido(
                "No se encontró la categoría.");
        }

        await _categoriaRepository.EliminarAsync(categoria);
        await _categoriaRepository.GuardarCambiosAsync();

        return ResultadoOperacion<bool>.Correcto(
            true,
            "Categoría eliminada correctamente.");
    }
}
