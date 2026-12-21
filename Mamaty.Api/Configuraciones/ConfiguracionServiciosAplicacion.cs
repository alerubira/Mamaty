
using Mamaty.Api.Services;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Configuraciones;

public static class ConfiguracionServiciosAplicacion
{
    public static IServiceCollection AgregarServiciosAplicacion(
        this IServiceCollection services)
    {
        services.AddScoped<
            IAdministradorInicialService,
            AdministradorInicialService>();

        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<ICategoriaService, CategoriaService>();
        services.AddScoped<IConstantesService, ConstantesService>();
        services.AddScoped<IFormaVentaService, FormaVentaService>();

        return services;
    }
}