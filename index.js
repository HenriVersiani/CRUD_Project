const data = require('./data/data');
const { getData, getById, createUser, updateById, deleteUser } = require('./functions/scripts');

const getAllUsers = getData(data)
const userById = getById(1)
const novoUsuario = createUser({ name: "Joao", email: 'joao@email.com', password: 'aaaaaaaaaaa2' })
const usuarioAtualizadoById = updateById(1,{ name: 'Maria', email: 'maria@email.com', password: 'abcccccf2' });
const deletarUsuarioById = deleteUser(20)

console.log(deletarUsuarioById)