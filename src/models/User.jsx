// Classe User (équivalent du modèle Flutter TP1)
class User {
  constructor(id, name, email, password) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.createdAt = new Date();
  }

  // Méthode getInitials() pour récupérer les initiales (TP1)
  getInitials() {
    return this.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  }
}

export default User;