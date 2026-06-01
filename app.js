let numero = document.getElementsByClassName("numero")
let operador = document.getElementsByClassName("operador")
let resultado = document.getElementById("resultado")

resultado.value = "0"

let operacion = ""
let tienePunto = false

function numeros(valor) {

    if (valor === ".") {

        if (tienePunto) {
            return
        }

        if (resultado.value === "0" || operacion === "") {
            operacion = "0.";
        } 
            
        else {
            operacion += ".";
        }

        tienePunto = true;
        resultado.value = operacion;
        return;
    }

    if (resultado.value === "0") {
        operacion = valor
    } 
    else {
        operacion += valor
    }

    resultado.value = operacion
}

function operadores(valor) {
    
    if (valor === "C") {
        operacion = ""
        resultado.value = "0"
        tienePunto = false
    }

    else if (valor === "←") {
        if (operacion.slice(-1) === ".") {
            tienePunto = false
        }
        operacion = operacion.slice(0, -1)
        let ultimoNumero = operacion.split(/[+\-*/]/).pop()
        tienePunto = ultimoNumero.includes(".")
        resultado.value = operacion || "0"
    }

    else if (valor === "%") {
        try {
            if (operacion === "") {
                return
            }
            operacion = (eval(operacion) / 100).toString()
            resultado.value = operacion
            tienePunto = operacion.includes(".")
        } 
        catch (error) {
            resultado.value = "Error"
            operacion = ""
            tienePunto = false
        }
    }

    else if (valor === "+" || valor === "-" || valor === "*" || valor === "/") {
        
        if (operacion.slice(-1) === ".") {
            return
        }
        if (resultado.value === "0") {
            operacion = "0" + (valor === "x" ? "*" : valor)
        } 
        else if (["+", "-", "*", "/"].includes(operacion.slice(-1))) {
            return
        } 
        else {
            operacion += (valor === "x" ? "*" : valor)
        }

        resultado.value = operacion
        tienePunto = false
    }

    else if (valor === "=") {
        if (operacion === "") {
            return
        }
        try {
            let result = eval(operacion)
            if (!isFinite(result)) {
                throw new Error()
            }
            resultado.value = result
            operacion = result.toString()
            tienePunto = operacion.includes(".")
            setTimeout(() => {
                resultado.value = "0"
                operacion = ""
                tienePunto = false
            }, 3000)
        } 
        catch (error) {
            resultado.value = "Error"
            setTimeout(() => {
                resultado.value = "0"
                operacion = ""
            }, 3000)
        }
    }
}

