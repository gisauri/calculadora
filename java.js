let montoInput = document.getElementById("monto");
let tasaInput = document.getElementById("tasa");
let tiempoInput = document.getElementById("tiempo");

montoInput.addEventListener("input", function () {
    let valor = this.value.replace(/\D/g, "");
    this.value = Number(valor).toLocaleString("es-DO");
});

function calcularPrestamo() {

    let monto = parseFloat(montoInput.value.replace(/,/g, ""));
    let tasaAnual = parseFloat(tasaInput.value);
    let meses = parseInt(tiempoInput.value);

    let tasaMensual = (tasaAnual / 100) / 12;

    let cuota = (monto * tasaMensual) /
                (1 - Math.pow(1 + tasaMensual, -meses));

    let totalPagado = cuota * meses;
    let interesTotal = totalPagado - monto;

    document.getElementById("liveAlertPlaceholder").innerHTML = `
        <div class="alert alert-primary alert-dismissible fade show" role="alert">
            <p>Cuota mensual estimada:
               <strong>RD$ ${cuota.toLocaleString("es-DO", { minimumFractionDigits: 2 })}</strong></p>
            <p>Total de interés pagado:
               <strong>RD$ ${interesTotal.toLocaleString("es-DO", { minimumFractionDigits: 2 })}</strong></p>
        </div>`;
}