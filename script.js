function cambiarMetodo(metodoIdentificador) {
    document.getElementById('seccion-punto-fijo').classList.add('oculto');
    document.getElementById('seccion-biseccion').classList.add('oculto');
    
    document.getElementById('btn-punto-fijo').classList.remove('activo');
    document.getElementById('btn-biseccion').classList.remove('activo');

    document.getElementById('seccion-' + metodoIdentificador).classList.remove('oculto');
    document.getElementById('btn-' + metodoIdentificador).classList.add('activo');
}

document.getElementById('formulario-punto-fijo').addEventListener('submit', function(evento) {
    evento.preventDefault();

    const ecuacion = document.getElementById('ecuacion').value.trim();
    const valorInicial = parseFloat(document.getElementById('valor-inicial').value);
    const toleranciaError = parseFloat(document.getElementById('tolerancia-error').value);

    document.getElementById('mensaje-error').textContent = '';
    document.getElementById('resultados-punto-fijo').classList.add('oculto');

    ejecutarMetodoPuntoFijo(ecuacion, valorInicial, toleranciaError);
});

function ejecutarMetodoPuntoFijo(ecuacion, valorInicial, toleranciaError) {
    let iteracion = 0;
    const maxIteraciones = 100;
    let errorActual = 100;
    let xi_actual = valorInicial;
    let xi_siguiente = valorInicial;

    try {
        const funcACompilar = math.compile(ecuacion);

        funcACompilar.evaluate({ x: xi_actual });

        while (errorActual > toleranciaError && iteracion < maxIteraciones) {
            
            xi_siguiente = funcACompilar.evaluate({ x: xi_actual });

            errorActual = Math.abs(xi_siguiente - xi_actual);

            xi_actual = xi_siguiente;
            iteracion++;

            if (!isFinite(xi_siguiente)) {
                mostrarError("La función está divergiendo. Intenta con otro valor inicial u otra función g(x).");
                return;
            }
        }

        if (iteracion >= maxIteraciones && errorActual > toleranciaError) {
             mostrarError("Se alcanzó el límite de " + maxIteraciones + " iteraciones sin llegar a la tolerancia (el método puede no converger).");
             return;
        }

        mostrarResultadosPuntoFijo(iteracion, xi_actual, errorActual);

    } catch (e) {
        mostrarError("Error en la fórmula matemática: " + e.message);
    }
}

function mostrarResultadosPuntoFijo(iteracion, xi, error) {
    const contenedorResultados = document.getElementById('resultados-punto-fijo');
    contenedorResultados.classList.remove('oculto');

    document.getElementById('res-iteracion').textContent = iteracion;
    document.getElementById('res-xi').textContent = xi.toFixed(6);
    document.getElementById('res-error').textContent = error.toFixed(8);
}

function mostrarError(mensaje) {
    const contenedorResultados = document.getElementById('resultados-punto-fijo');
    contenedorResultados.classList.remove('oculto');
    
    document.getElementById('res-iteracion').textContent = "-";
    document.getElementById('res-xi').textContent = "-";
    document.getElementById('res-error').textContent = "-";

    document.getElementById('mensaje-error').textContent = mensaje;
}

function ejecutarMetodoBiseccion(ecuacion, limiteInferior, limiteSuperior, toleranciaError) {
    console.log("Método de Bisección ejecutado");
}
