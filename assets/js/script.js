const baseUrl = 'https://jsonplaceholder.typicode.com';
const users = document.getElementById('users');
const usersAsync = document.getElementById('usersAsync');

// Fetch con promesas
fetch(`${baseUrl}/users`)
  .then((response) => {
    console.log(response);
    // Es necesario procesar la respuesta para transformarla en un objeto JS
    return response.json(); // tambien devuelve otra promesa, habrá que encadenar otro .then()
  })
  .then((usuarios) => {
    console.log(usuarios);

    // Renderizar usuarios en el DOM
    usuarios.forEach((usuario) => {
      const userP = `
        <p>${usuario.name} - ${usuario.email}</p>
      `;
      users.innerHTML += userP;
    });
  })
  .catch((error) => console.error(error));

// Fetch con Async/Await
const fetchUsers = async () => {
  try {
    const response = await fetch(`${baseUrl}/users`);
    const usersApi = await response.json();
    usersApi.forEach((user) => {
      usersAsync.innerHTML += `<p>${user.id}: ${user.name} - ${user.email}</p>`;
    });
  } catch (error) {
    console.error(error);
  }
};
fetchUsers();
