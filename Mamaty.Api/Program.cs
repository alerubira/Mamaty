
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using Mamaty.Api.Data;
using Mamaty.Api.Services;
using Mamaty.Api.Services.Interfaces;

var builder = WebApplication.CreateBuilder(args);

// Servicios
builder.Services.AddControllersWithViews();
// Configuración de protección CSRF
builder.Services.AddAntiforgery(options =>
{
    options.HeaderName = "X-CSRF-TOKEN";

    options.Cookie.Name = "Mamaty.Csrf";
    options.Cookie.HttpOnly = true;
    options.Cookie.SecurePolicy = builder.Environment.IsDevelopment()
        ? CookieSecurePolicy.None
        : CookieSecurePolicy.Always;
    options.Cookie.SameSite = SameSiteMode.Lax;
});
// Configuración de CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactPolicy", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

// Configuración de MySQL mediante Pomelo
var connectionString = builder.Configuration.GetConnectionString("MariaDB");

builder.Services.AddDbContext<MamatyDbContext>(options =>
    options.UseMySql(
        connectionString,
        ServerVersion.AutoDetect(connectionString)
    )
);
builder.Services.AddIdentity<IdentityUser, IdentityRole>(options =>
{
    // Configuración de usuario
    options.User.RequireUniqueEmail = true;

    // Configuración de contraseña
    options.Password.RequiredLength = 8;
    options.Password.RequireDigit = true;
    options.Password.RequireUppercase = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireNonAlphanumeric = true;
    // Configuración de bloqueo
    options.Lockout.MaxFailedAccessAttempts = 5;
    options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(5);
    options.Lockout.AllowedForNewUsers = true;
})
.AddEntityFrameworkStores<MamatyDbContext>()
.AddDefaultTokenProviders();
// Configuración de cookies
builder.Services.ConfigureApplicationCookie(options =>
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
builder.Services.AddScoped<
    IAdministradorInicialService,
    AdministradorInicialService>();
builder.Services.AddAuthorization();

var app = builder.Build();
// Creación controlada del administrador inicial
if (args.Contains("--crear-admin", StringComparer.OrdinalIgnoreCase))
{
    using var scope = app.Services.CreateScope();

    var servicio = scope.ServiceProvider
        .GetRequiredService<IAdministradorInicialService>();

    Console.WriteLine("=== Crear administrador inicial ===");

    Console.Write("Nombre de usuario: ");
    string nombreUsuario = Console.ReadLine() ?? string.Empty;

    Console.Write("Correo electrónico: ");
    string correo = Console.ReadLine() ?? string.Empty;

    Console.Write("Contraseña: ");
    string contraseña = LeerContraseña();

    Console.Write("Confirmar contraseña: ");
    string confirmacion = LeerContraseña();

    if (contraseña != confirmacion)
    {
        Console.WriteLine("Las contraseñas no coinciden.");
        return;
    }

    var resultado = await servicio.CrearAdministradorInicialAsync(
        nombreUsuario,
        correo,
        contraseña);

    if (resultado.Succeeded)
    {
        Console.WriteLine("Administrador creado correctamente.");
    }
    else
    {
        Console.WriteLine("No se pudo crear el administrador:");

        foreach (var error in resultado.Errors)
        {
            Console.WriteLine($"- {error.Description}");
        }
    }

    return;
}

// Pipeline HTTP
if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}

app.UseHttpsRedirection();
app.UseCors("ReactPolicy");
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();


app.Run();
static string LeerContraseña()
{
    var contraseña = new System.Text.StringBuilder();

    ConsoleKeyInfo tecla;

    do
    {
        tecla = Console.ReadKey(intercept: true);

        if (tecla.Key == ConsoleKey.Backspace &&
            contraseña.Length > 0)
        {
            contraseña.Length--;
        }
        else if (!char.IsControl(tecla.KeyChar) &&
                 tecla.Key != ConsoleKey.Enter)
        {
            contraseña.Append(tecla.KeyChar);
        }

    } while (tecla.Key != ConsoleKey.Enter);

    Console.WriteLine();

    return contraseña.ToString();
}