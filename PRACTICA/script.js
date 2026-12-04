let formulario = document.querySelector("#formulario");

        let nombre = document.querySelector("#nombre");
        let apellidos = document.querySelector("#apellidos");
        let email = document.querySelector("#email");
        let direccion = document.querySelector("#direccion");
        let telefono = document.querySelector("#telefono");
        let consulta = document.getElementsByName("consulta");


        let errorNombre = document.querySelector("#errorNombre");
        let errorApellidos = document.querySelector("#errorApellidos");
        let errorEmail = document.querySelector("#errorEmail");
        let errorDireccion = document.querySelector("#errorDireccion");
        let errorTelefono = document.querySelector("#errorTelefono");
        let errorConsulta = document.querySelector("#errorConsulta");


        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const regexTel = /^(?:(?:\+34|0034)?[67]\d{8})$/; 

        function validar(event) {
            let errores = false;

            errorNombre.style.visibility = "hidden";
            errorApellidos.style.visibility = "hidden";
            errorEmail.style.visibility = "hidden";
            errorDireccion.style.visibility = "hidden";
            errorTelefono.style.visibility = "hidden";
            errorConsulta.style.visibility = "hidden";


            // VALIDAR: Nombre y Apellidos
            if (nombre.value.trim() === "") {
                errorNombre.textContent = "Introduce tu nombre";
                errorNombre.style.visibility = "visible";
                errores = true;
            }
            else if (nombre.value.trim().length > 15) {
                errorNombre.textContent = "Máximo 15 caracteres";
                errorNombre.style.visibility = "visible";
                errores = true;
            }

            if (apellidos.value.trim() === "") {
                errorApellidos.textContent = "Introduce tus apellidos";
                errorApellidos.style.visibility = "visible";
                errores = true;
            }
            else if (apellidos.value.trim().length > 30) {
                errorApellidos.textContent = "Máximo 30 caracteres";
                errorApellidos.style.visibility = "visible";
                errores = true;
            }



            // VALIDAR: email
            if (email.value.trim() === "") {
                errorEmail.textContent = "Introduce tu correo";
                errorEmail.style.visibility = "visible";
                errores = true;
            }
            else if (!regexEmail.test(email.value.trim())) {
                errorEmail.textContent = "Correo incorrecto";
                errorEmail.style.visibility = "visible";
                errores = true;
            }



            // VALIDAR: telefono
            if (telefono.value.trim() === "") {
                errorTelefono.textContent = "Introduce tu telefono";
                errorTelefono.style.visibility = "visible";
                errores = true;
            }
            else if (!regexTel.test(telefono.value.trim())) {
                errorTelefono.textContent = "Telefono incorrecto";
                errorTelefono.style.visibility = "visible";
                errores = true;
            }



            // VALIDAR: direccion
            if (direccion.value.trim() === "") {
                errorDireccion.textContent = "Introduce tu direccion";
                errorDireccion.style.visibility = "visible";
                errores = true;
            }
            else if (direccion.value.trim().length > 40) {
                errorDireccion.textContent = "Máximo 40 caracteres";
                errorDireccion.style.visibility = "visible";
                errores = true;
            }



            // VALIDAR: checkbox
            let seleccionado = false;

            for (let casilla of consulta) {
                if (casilla.checked) {
                    seleccionado = true;
                    break;
                }
            }

            if (!seleccionado) {
                errorConsulta.textContent = "Selecciona un tipo de consulta";
                errorConsulta.style.visibility = "visible";
                errores = true;
            }


            // Si hay erorres: 
            if (errores) {
                let campos = [
                    [nombre, errorNombre],
                    [apellidos, errorApellidos],
                    [email, errorEmail],
                    [telefono, errorTelefono],
                    [direccion, errorDireccion],
                    [consulta[0], errorConsulta]
                ];

                for (let campo of campos) {
                    if (campo[1].style.visibility === "visible") {
                        campo[0].focus();
                        break;
                    }
                }
                event.preventDefault();
            }
        }

        function controlEventos() {
            formulario.addEventListener("submit", validar);
        }

        document.addEventListener("DOMContentLoaded", controlEventos);