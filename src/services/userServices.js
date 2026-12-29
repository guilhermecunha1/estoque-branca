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

  const userWithoutPassword = removePassword(user);

  return userWithoutPassword;
}

async function editUserName(id, name) {
  const user = await User.findOne({
    _id: id,
    active: true,
  });

  userExists(user);

  user.name = name;

  await user.save();

  const userWithoutPassword = removePassword(user)
  return userWithoutPassword
}
//Admin
async function editUserRole(id, role) {
  const user = await User.findOneAndUpdate(
    { _id: id, active: true },
    { role },
    { new: true },
  );

  userExists(user);

  const userWithoutPassword = removePassword(user);

  return userWithoutPassword;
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

  const userWithoutPassword = removePassword(user);

  return userWithoutPassword;
}

async function deactivateUser(id) {}

// CONSULTAS

async function getOneUser(id) {}

async function getUsers() {}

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
