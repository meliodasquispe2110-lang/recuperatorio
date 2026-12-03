const vistas = { home: 'home', login: 'login', panel: 'panel' };
let sesion = null; 

function mostrar(nombre) {
  if (nombre === 'panel' && !sesion) nombre = 'login'; 
  if (!vistas[nombre]) nombre = 'home';
  document.querySelectorAll('.view').forEach(v => (v.hidden = v.id !== nombre));
  if (nombre === 'panel') {
    document.getElementById('nombre').textContent = sesion;
    document.getElementById('usuario-top').textContent = sesion;
    document.getElementById('panel').classList.toggle('cerrado', window.innerWidth <= 640);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => mostrar(location.hash.slice(1)));


const ofertas = '<span>Ofertas academicas 2027 <b> ==> CLICK AQUI!!! <== </b></span><span>-</span>';
document.getElementById('marquee').innerHTML = ofertas.repeat(14); 

const facultades = [
  { nombre: 'Facultad de Artes', foto: 'https://uatf.edu.bo/assets/images/faculties/ARTES.webp' },
  { nombre: 'Facultad de Ciencias Agrícolas y Pecuarias', foto: 'https://uatf.edu.bo/assets/images/faculties/CIENCIAS%20AGRICOLAS%20Y%20PP.webp' },
  { nombre: 'Facultad de Ciencias Económicas, Financieras y Administrativas', foto: 'https://uatf.edu.bo/assets/images/faculties/ECONOMICAS%20FF%20Y%20AA.webp' },
  { nombre: 'Facultad de Ciencias Puras', foto: 'https://uatf.edu.bo/assets/images/faculties/CIENCIAS%20PURAS.webp' },
  { nombre: 'Facultad de Ciencias Sociales y Humanísticas', foto: 'https://uatf.edu.bo/assets/images/faculties/CIENCIAS%20SOCIALES.webp' },
  { nombre: 'Facultad de Derecho', foto: 'https://uatf.edu.bo/assets/images/faculties/DERECHO.webp' },
  { nombre: 'Facultad de Ingeniería', foto: 'https://uatf.edu.bo/assets/images/faculties/INGENIERIA.webp' },
  { nombre: 'Facultad de Ingeniería Geológica', foto: 'https://uatf.edu.bo/assets/images/faculties/ING%20GEOLOGICA.webp' },
  { nombre: 'Facultad de Ingeniería Minera', foto: 'https://uatf.edu.bo/assets/images/faculties/ING%20MINERA.webp' },
  { nombre: 'Facultad de Ingeniería Tecnológica', foto: 'https://uatf.edu.bo/assets/images/faculties/ING%20TECNOLOGICA.webp' },
  { nombre: 'Facultad de Ciencias de la Salud', foto: 'https://uatf.edu.bo/assets/images/faculties/FACULTAD%20CIENCIAS%20DE%20LA%20SALUD.webp' },
  { nombre: 'Facultad de Medicina', foto: 'https://uatf.edu.bo/assets/images/uatf.webp' },
  { nombre: 'Vicerrectorado', foto: 'https://uatf.edu.bo/assets/images/uatf.webp' }
];
document.getElementById('facultades').innerHTML = facultades.map((f, i) =>
  `<div class="fac${i === 12 ? ' vice' : ''}">
     <div class="img"><img src="${f.foto}" alt="${f.nombre}"></div><p>${f.nombre}</p></div>`).join('');


document.getElementById('burger').addEventListener('click', () =>
  document.getElementById('topbar').classList.toggle('abierto'));
document.getElementById('subir').addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' }));
document.querySelectorAll('[data-go]').forEach(a =>
  a.addEventListener('click', e => { e.preventDefault(); location.hash = a.dataset.go; }));


document.getElementById('form-login').addEventListener('submit', e => {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value.trim();
  const clave = document.getElementById('clave').value.trim();
  const error = document.getElementById('error');
   if (usuario !== 'ayudaauxi' || clave !== '2026') { error.hidden = false; return; 
    
  }
  error.hidden = true;
  sesion = usuario;
  location.hash = 'panel';
});


document.getElementById('toggle').addEventListener('cerrado', () =>
  document.getElementById('panel').classList.toggle('cerrado'));

document.querySelectorAll('#menu > li > button').forEach(btn =>
  btn.addEventListener('click', () => {
    const li = btn.parentElement;
    const abierto = li.classList.contains('open');
    document.querySelectorAll('#menu > li').forEach(x => x.classList.remove('open'));
    if (!abierto) li.classList.add('open');
    
  }));

document.getElementById('salir').addEventListener('click', e => {
  e.preventDefault();
  sesion = null;
  document.getElementById('form-login').reset();
  location.hash = 'home';
});

mostrar(location.hash.slice(1) || 'home');