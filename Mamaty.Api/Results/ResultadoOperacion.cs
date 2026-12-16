
namespace Mamaty.Api.Results;

public class ResultadoOperacion<T>
{
    public bool Exito { get; private set; }

    public string Mensaje { get; private set; } = string.Empty;

    public T? Datos { get; private set; }

    public List<string> Errores { get; private set; } = [];

    private ResultadoOperacion()
    {
    }

    public static ResultadoOperacion<T> Correcto(
        T? datos,
        string mensaje = "Operación realizada correctamente.")
    {
        return new ResultadoOperacion<T>
        {
            Exito = true,
            Mensaje = mensaje,
            Datos = datos
        };
    }

    public static ResultadoOperacion<T> Fallido(
        string mensaje,
        IEnumerable<string>? errores = null)
    {
        return new ResultadoOperacion<T>
        {
            Exito = false,
            Mensaje = mensaje,
            Errores = errores?.ToList() ?? []
        };
    }
}
