
using Microsoft.Extensions.DependencyInjection;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Inicializacion;

public static class CrearAdministradorInicial
{
    public static async Task<bool> EjecutarSiSolicitadoAsync(
        string[] args,
        IServiceProvider servicios)
    {
        if (!args.Contains("--crear-admin", StringComparer.OrdinalIgnoreCase))
        {
            return false;
        }

        using var scope = servicios.CreateScope();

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
            return true;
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

        return true;
    }

    private static string LeerContraseña()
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
}
