
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Mamaty.Api.Data;
using Mamaty.Api.Services;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Configuraciones;

public static class ConfiguracionServicios
{
    public static IServiceCollection AgregarServiciosMamaty(
        this IServiceCollection services,
        IConfiguration configuracion,
        IWebHostEnvironment entorno)
    {
        // Controladores
        services.AddControllersWithViews();

        // Protección CSRF
        services.AddAntiforgery(options =>
        {
            options.HeaderName = "X-CSRF-TOKEN";

            options.Cookie.Name = "Mamaty.Csrf";
            options.Cookie.HttpOnly = true;
            options.Cookie.SecurePolicy = entorno.IsDevelopment()
                ? CookieSecurePolicy.None
                : CookieSecurePolicy.Always;
            options.Cookie.SameSite = SameSiteMode.Lax;
        });

        // CORS
            // CORS
        var origenFrontend = configuracion["Frontend:Origen"];

        if (string.IsNullOrWhiteSpace(origenFrontend))
        {
            throw new InvalidOperationException(
                "No se configuró el origen del frontend.");
        }

        services.AddCors(options =>
        {
            options.AddPolicy("ReactPolicy", policy =>
            {
                policy
                    .WithOrigins(origenFrontend)
                    .AllowAnyHeader()
                    .AllowAnyMethod()
                    .AllowCredentials();
            });
        });

        // MySQL
        var connectionString = configuracion.GetConnectionString("MariaDB");

        services.AddDbContext<MamatyDbContext>(options =>
            options.UseMySql(
                connectionString,
                ServerVersion.AutoDetect(connectionString)
            )
        );

        // Identity
        services.AddIdentity<IdentityUser, IdentityRole>(options =>
        {
            options.User.RequireUniqueEmail = true;

            options.Password.RequiredLength = 8;
            options.Password.RequireDigit = true;
            options.Password.RequireUppercase = true;
            options.Password.RequireLowercase = true;
            options.Password.RequireNonAlphanumeric = true;

            options.Lockout.MaxFailedAccessAttempts = 5;
            options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(5);
            options.Lockout.AllowedForNewUsers = true;
        })
        .AddEntityFrameworkStores<MamatyDbContext>()
        .AddDefaultTokenProviders();

        // Cookies de autenticación
        services.ConfigureApplicationCookie(options =>
        {
            options.Cookie.HttpOnly = true;
            options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
            options.Cookie.SameSite = SameSiteMode.Lax;

            options.Events.OnRedirectToLogin = context =>
            {
                context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                return Task.CompletedTask;
            };

            options.Events.OnRedirectToAccessDenied = context =>
            {
                context.Response.StatusCode = StatusCodes.Status403Forbidden;
                return Task.CompletedTask;
            };
        });

        // Servicios de la aplicación
        services.AddScoped<
            IAdministradorInicialService,
            AdministradorInicialService>();

        services.AddAuthorization();

        return services;
    }
}