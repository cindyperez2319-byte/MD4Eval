class UserManager {
  constructor() {
    this.users = [];
    this.ready = this.loadData();
  }
  async loadData() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    this.users = await res.json();
    console.log("Usuarios cargados:", this.users);
  }

  async listarNombres() {
    await this.ready;
    console.log("Nombres de usuarios:");
    this.users.forEach((user) => console.log(user.name));
  }

  async buscarInfoBasica() {
    await this.ready;
    const nombre = prompt("Ingresa el nombre del usuario:");
    const user = this.users.find(
      (u) => u.name.toLowerCase() === nombre.toLowerCase(),
    );

    if (user) {
      console.log({
        username: user.username,
        email: user.email,
      });
    } else {
      console.log("Usuario no encontrado");
    }
  }

  async buscarDireccion() {
    await this.ready;
    const nombre = prompt("Ingresa el nombre del usuario:");
    const user = this.users.find(
      (u) => u.name.toLowerCase() === nombre.toLowerCase(),
    );

    if (user) {
      console.log("Dirección del usuario:");
      console.log(user.address);
    } else {
      console.log("Usuario no encontrado");
    }
  }

  async buscarInfoAvanzada() {
    await this.ready;
    const nombre = prompt("Ingresa el nombre del usuario:");
    const user = this.users.find(
      (u) => u.name.toLowerCase() === nombre.toLowerCase(),
    );

    if (user) {
      console.log("Información avanzada:");
      console.log({
        phone: user.phone,
        website: user.website,
        company: user.company,
      });
    } else {
      console.log("Usuario no encontrado");
    }
  }

  async listarCompanias() {
    await this.ready;
    console.log("Compañías y catchphrase:");
    this.users.forEach((user) => {
      console.log(`${user.company.name} - ${user.company.catchPhrase}`);
    });
  }

  async listarNombresOrdenados() {
    await this.ready;
    const nombresOrdenados = this.users
      .map((user) => user.name)
      .sort((a, b) => a.localeCompare(b));

    console.log("Nombres ordenados alfabéticamente:");
    nombresOrdenados.forEach((nombre) => console.log(nombre));
  }
}

const manager = new UserManager();

document
  .getElementById("btnListarNombres")
  .addEventListener("click", () => manager.listarNombres());
document
  .getElementById("btnBuscarBasico")
  .addEventListener("click", () => manager.buscarInfoBasica());
document
  .getElementById("btnBuscarDireccion")
  .addEventListener("click", () => manager.buscarDireccion());
document
  .getElementById("btnBuscarAvanzada")
  .addEventListener("click", () => manager.buscarInfoAvanzada());
document
  .getElementById("btnListarCompanias")
  .addEventListener("click", () => manager.listarCompanias());
document
  .getElementById("btnNombresOrdenados")
  .addEventListener("click", () => manager.listarNombresOrdenados());
