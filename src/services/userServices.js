import User from "../models/User.js";
import bcrypt from "bcrypt";

//Admin
async function createUser(name, email, password) {
  //Enviar do controller pra cá com spread !!

  const emailExists = await User.findOne({ email });

  if (emailExists) {
    const err = new Error("Esse e-mail ja esta sendo utilizado");
    err.statusCode = 409;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({ name, email, password: hashedPassword });

  return removePassword(user);
}

async function editUserName(id, name) {
  const user = await User.findOneAndUpdate(
    { _id: id, active: true },
    { name },
    { new: true, runValidators: true },
  );

  userExists(user);

  return removePassword(user);
}
//Admin
async function editUserRole(id, role) {
  const user = await User.findOneAndUpdate(
    { _id: id, active: true },
    { role },
    { new: true },
  );

  userExists(user);

  return removePassword(user);
}

async function editUserPassoword(id, oldPassword, newPassword) {
  const user = await User.findOne({
    _id: id,
    active: true,
  });

  userExists(user);

  const isPasswordValid = await bcrypt.compare(oldPassword, user.password);

  if (!isPasswordValid) {
    const err = new Error("Senha Inválida.");
    err.statusCode = 401;
    throw err;
  }

  const hashedNewPassoword = await bcrypt.hash(newPassword, 12);

  user.password = hashedNewPassoword;
  await user.save();

  return removePassword(user);
}

async function deactivateUser(id) {
  const user = await User.findOne({
    _id: id,
    active: true,
  });

  userExists(user);

  user.active = false;

  return removePassword(user);
}

// CONSULTAS

async function getOneUser(id) {
  const user = await User.findOne({
    _id: id,
    active: true,
  });

  userExists(user);

  return removePassword(user);
}

async function getUsers() {
  const users = await User.find();

  const usersWithoutPassword = users.map((user) => removePassword(user));

  return usersWithoutPassword;
}

async function searchUsers(name) {
  const users = await User.find({
    name: { $regex: name, $options: "i" },
  });

  const usersWithoutPassword = users.map((user) => removePassword(user));

  return usersWithoutPassword;
}

// DRY

function userExists(user) {
  if (!user) {
    const err = new Error("Usuario não encontrado");
    err.statusCode = 404;
    throw err;
  }
}

function removePassword(user) {
  //cria objeto sem senha para enviar ao cliente
  const userWithoutPassword = user.toObject();
  delete userWithoutPassword.password;

  return userWithoutPassword;
}

export{
  createUser,
  editUserName,
  editUserRole,
  editUserPassoword,
  deactivateUser,
  getOneUser,
  getUsers,
  searchUsers
}
