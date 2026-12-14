
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Mamaty.Api.Constants;
using Mamaty.Api.Data;
using Mamaty.Api.Services.Interfaces;
using System.Data;

namespace Mamaty.Api.Services;

public class AdministradorInicialService : IAdministradorInicialService
{
    private readonly UserManager<IdentityUser> _userManager;
    private readonly RoleManager<IdentityRole> _roleManager;
    private readonly MamatyDbContext _context;

    private const string NombreBloqueo = "mamaty_crear_admin_inicial";

    public AdministradorInicialService(
        UserManager<IdentityUser> userManager,
        RoleManager<IdentityRole> roleManager,
        MamatyDbContext context)
    {
        _userManager = userManager;
        _roleManager = roleManager;
        _context = context;
    }

    public async Task<IdentityResult> CrearAdministradorInicialAsync(
        string nombreUsuario,
        string correo,
        string contraseña)
    {
        if (string.IsNullOrWhiteSpace(nombreUsuario) ||
            string.IsNullOrWhiteSpace(correo) ||
            string.IsNullOrWhiteSpace(contraseña))
        {
            return Error("Todos los campos son obligatorios.");
        }

        // Abrir conexión y adquirir bloqueo exclusivo en MySQL.
        await _context.Database.OpenConnectionAsync();

        try
        {
            var conexion = _context.Database.GetDbConnection();

            await using var comando = conexion.CreateCommand();

            comando.CommandText = "SELECT GET_LOCK(@nombre, 10);";

            var parametro = comando.CreateParameter();
            parametro.ParameterName = "@nombre";
            parametro.Value = NombreBloqueo;
            comando.Parameters.Add(parametro);

            var resultadoBloqueo = await comando.ExecuteScalarAsync();

            if (Convert.ToInt32(resultadoBloqueo) != 1)
                return Error("No se pudo obtener el bloqueo para crear el administrador.");

            try
            {
                await using var transaccion =
                    await _context.Database.BeginTransactionAsync(
                        IsolationLevel.ReadCommitted);

                // Comprobar si ya existe un administrador.
                if (await _roleManager.RoleExistsAsync(Roles.Administrador))
                {
                    var administradores = await _userManager
                        .GetUsersInRoleAsync(Roles.Administrador);

                    if (administradores.Count > 0)
                        return Error("Ya existe un administrador.");
                }

                // Comprobar nombre de usuario.
                var usuarioExistente = await _userManager
                    .FindByNameAsync(nombreUsuario);

                if (usuarioExistente != null)
                    return Error("El nombre de usuario ya está registrado.");

                // Comprobar correo.
                var correoExistente = await _userManager
                    .FindByEmailAsync(correo);

                if (correoExistente != null)
                    return Error("El correo electrónico ya está registrado.");

                // Crear rol.
                if (!await _roleManager.RoleExistsAsync(Roles.Administrador))
                {
                    var resultadoRol = await _roleManager.CreateAsync(
                        new IdentityRole(Roles.Administrador));

                    if (!resultadoRol.Succeeded)
                        return resultadoRol;
                }

                // Crear usuario.
                var usuario = new IdentityUser
                {
                    UserName = nombreUsuario,
                    Email = correo,
                    EmailConfirmed = false
                };

                var resultadoUsuario = await _userManager
                    .CreateAsync(usuario, contraseña);

                if (!resultadoUsuario.Succeeded)
                    return resultadoUsuario;

                // Asignar rol.
                var resultadoAsignacion = await _userManager
                    .AddToRoleAsync(usuario, Roles.Administrador);

                if (!resultadoAsignacion.Succeeded)
                    return resultadoAsignacion;

                await transaccion.CommitAsync();

                return IdentityResult.Success;
            }
            finally
            {
                // Liberar bloqueo de MySQL.
                await using var liberar = conexion.CreateCommand();

                liberar.CommandText = "SELECT RELEASE_LOCK(@nombre);";

                var parametroLiberar = liberar.CreateParameter();
                parametroLiberar.ParameterName = "@nombre";
                parametroLiberar.Value = NombreBloqueo;
                liberar.Parameters.Add(parametroLiberar);

                await liberar.ExecuteScalarAsync();
            }
        }
        finally
        {
            await _context.Database.CloseConnectionAsync();
        }
    }

    private static IdentityResult Error(string mensaje)
    {
        return IdentityResult.Failed(new IdentityError
        {
            Description = mensaje
        });
    }
}
