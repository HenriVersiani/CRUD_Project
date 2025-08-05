const data = require('../data/data')
const { verifyData, verifyId, verifyUser, verifyEmail, verifyName, verifyPassword } = require('../middlewares/validations')

// Função para retornar todos os dados
function getData(data) {

    const verifiedData = verifyData(data)

    if (verifiedData) {
        return verifiedData
    }

    return data
}

// Função para buscar usuário por ID
function getById(id) {

    const verifiedId = verifyId(id)

    if (verifiedId) {
        return verifiedId
    }

    const idUser = data.find((element) => element.id == id)
    return idUser
}

// Função para criar novo usuário
function createUser(user) {

    // essas verificaçoes vao ser feitas no middleware.

    const verifiedUser = verifyUser(user)
    const verifiedEmail = verifyEmail(user.email)
    const verifiedName = verifyName(user.name)
    const verifiedPassword = verifyPassword(user.password)

    if (verifiedUser) {
        return verifiedUser
    }
    if (verifiedEmail) {
        return verifiedEmail
    }
    if (verifiedName) {
        return verifiedName
    }
    if (verifiedPassword) {
        return verifiedPassword
    }

    const novoId = data.length + 1

    user.id = novoId

    data.push(user)

    return data
}

// Função para atualizar usuário por ID
function updateById(id, userUpdateData) {

    const verifiedId = verifyId(id)
    const verifiedEmail = verifyEmail(userUpdateData.email)
    const verifiedName = verifyName(userUpdateData.name)
    const verifiedPassword = verifyPassword(userUpdateData.password)

    if (verifiedId) {
        return verifiedId
    }
    if (verifiedEmail) {
        return verifiedEmail
    }
    if (verifiedName) {
        return verifiedName
    }
    if (verifiedPassword) {
        return verifiedPassword
    }

    const usuario = data.find((element) => element.id == id)

    usuario.name = userUpdateData.name
    usuario.email = userUpdateData.email
    usuario.password = userUpdateData.password

    return data
}

// funçao delete

function deleteUser(id) {

    const newRemovedArray = []
    let removedUser = ""

    for (let index = 0; index < data.length; index++) {
        const user = data[index];

        if (user.id !== id) {
            newRemovedArray.push(user)
        } else {
            removedUser = user.name
        }
    }

    if (data.length == newRemovedArray.length) {
        return "Usuário não encontrado(s)"
    }

    return {
        array: newRemovedArray,
        message: `Usuário(s) ${removedUser} removido(s)`
    }

}



module.exports = {
    getData,
    getById,
    createUser,
    updateById,
    deleteUser,
};