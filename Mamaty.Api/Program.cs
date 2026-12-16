
using Mamaty.Api.Configuraciones;
using Mamaty.Api.Inicializacion;

var builder = WebApplication.CreateBuilder(args);

// Registro de servicios
builder.Services.AgregarServiciosMamaty(
    builder.Configuration,
    builder.Environment
);

var app = builder.Build();

// Inicialización controlada
if (await CrearAdministradorInicial.EjecutarSiSolicitadoAsync(args, app.Services))
{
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