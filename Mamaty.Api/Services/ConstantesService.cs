using System.Reflection;
using Mamaty.Api.Constants;
using Mamaty.Api.DTOs.Configuracion;
using Mamaty.Api.Results;
using Mamaty.Api.Services.Interfaces;

namespace Mamaty.Api.Services;

public class ConstantesService : IConstantesService
{
    public ResultadoOperacion<ConstantesDto> ObtenerConstantes()
    {
        var constantes = new ConstantesDto();

        var grupos = typeof(LimitesTexto).GetNestedTypes(
            BindingFlags.Public
        );

        foreach (var grupo in grupos)
        {
            var valores = new Dictionary<string, int>();

            var propiedades = grupo.GetFields(
                BindingFlags.Public | BindingFlags.Static
            )
            .Where(p => p.IsLiteral && p.FieldType == typeof(int));

            foreach (var propiedad in propiedades)
            {
                var nombrePropiedad = char.ToLowerInvariant(propiedad.Name[0])
                    + propiedad.Name[1..];

                valores[nombrePropiedad] =
                    (int)propiedad.GetRawConstantValue()!;
            }

            var nombreGrupo = (string)grupo
                .GetField("Clave")!
                .GetRawConstantValue()!;

            constantes[nombreGrupo] = valores;
        }

        return ResultadoOperacion<ConstantesDto>.Correcto(
            constantes,
            "Constantes obtenidas correctamente."
        );
    }
}