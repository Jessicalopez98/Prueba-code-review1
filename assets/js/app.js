const baseEndpoint = 'https://api.github.com';
const usersEndpoint = `${baseEndpoint}/users`;
const $n = document.querySelector('.name');//se modifico 'name' a '.name' para identificar class name
const $b = document.querySelector('#blog');
const $l = document.querySelector('.location');

async function displayUser(username) {// se agrego async para el uso de await
  $n.textContent = 'cargando...';
  const response = await fetch (`${usersEndpoint}/${username}`);
  const data = await response.json();  //  convertir a JSON
  console.log(data);
  $n.textContent = `${data.name}`;//se cambiaron'' a ``
  $b.textContent = `${data.blog}`;//se cambiaron'' a ``
  $l.textContent = `${data.location}`;//se cambiaron'' a ``
}

function handleError(err) {
  console.log('OH NO!');
  console.log(err);
  $n.textContent = `Algo salió mal: ${err.message}`;//se cambiaron'' a ``
}

displayUser('stolinski').catch(handleError);