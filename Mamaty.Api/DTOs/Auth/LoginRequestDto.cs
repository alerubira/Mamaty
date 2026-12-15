
using System.ComponentModel.DataAnnotations;

namespace Mamaty.Api.DTOs.Auth;

public class LoginRequestDto
{
    [Required(ErrorMessage = "El usuario o correo electrónico es obligatorio.")]
    [StringLength(256, ErrorMessage = "El usuario o correo electrónico no puede superar los 256 caracteres.")]
    [Display(Name = "Usuario o correo electrónico")]
    public string UsuarioCorreo { get; set; } = string.Empty;

    [Required(ErrorMessage = "La contraseña es obligatoria.")]
    [StringLength(256, ErrorMessage = "La contraseña no puede superar los 256 caracteres.")]
    [Display(Name = "Contraseña")]
    public string Contraseña { get; set; } = string.Empty;
}