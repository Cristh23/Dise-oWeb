

const inpNombre = document.getElementbyId('input-nombre');
const inpTeléfono = document.getElementbyId('input-telefono');
const inpDirección = document.getElementbyId('input-direccion');
const inpCorreo = document.getElementbyId('input-correo');

async function enviardatos ()
{
const nombre = inpNombre.value;
const telefono = inpTeléfono.value;
const direccion = inpDirección.value;
const correo = inpCorreo.value;

if (!nombre || !telefono || !direccion || !correo)
{
    alert('Por favor completar todos los campos');
    return;
}

alert('Datos enviados Correctamente');
document.getElementById('input-nombre').value="";
document.getElementById('input-telefono').value="";
document.getElementById('input-dirreccion').value="";
document.getElementById('input-correo').value="";

}