using Mamaty.Api.Repositories;
using Mamaty.Api.Repositories.Interfaces;

namespace Mamaty.Api.Configuraciones;

public static class ConfiguracionRepositorios
{
    public static IServiceCollection AgregarRepositorios(
        this IServiceCollection services)
    {
        services.AddScoped<ICategoriaRepository, CategoriaRepository>();
        services.AddScoped<IFormaVentaRepository, FormaVentaRepository>();

        return services;
    }
}