function validarUsuario() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    const usuarios = [
        {
            nombre: "Dylan",
            email: "dylan@martinez.com",
            password: "123"
        },
        {
            nombre: "Mamado",
            email: "mamado@gmail.com",
            password: "789"
        },
        {
            nombre: "Chimis",
            email: "chimis@gmail.com",
            password: "456"
        }
    ];

    for (let usuario of usuarios) {
        if (
            name === usuario.nombre &&
            email === usuario.email &&
            password === usuario.password
        ) {
            alert("Usuario validado correctamente");
            return true;
        }
    }

    alert("Usuario o contraseña incorrectos");
    return false;
}