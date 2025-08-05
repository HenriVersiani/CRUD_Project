function verifyData(data){

    if(data.length == 0 || !data){
        return "Data não existe ou é um array vazio"
    }

    return null

}

function verifyId(id){

    if(!id){
        return "Id não encontrado"
    }

    if(typeof id !== "number"){
        return "O Id enviado não é um número"
    }
    
    return null
}

function verifyUser(user){

    const {password, name, email } = user

    if(!password || !name || !email){
        return "Preencha todos os campos"
    }
}

function verifyName(name){
    if(name.length < 3 || typeof name !== "string"){
        return "Nome inválido"
    }
}

function verifyEmail(email){
    if(!email.includes("@") || !email.includes(".com")){
        return "Email inválido"
    }
}

function verifyPassword(password){

    const regex = /.*\d.*/
    
    if(password.length < 8 || !regex.test(password)){
        return "Senha Inválida"
    }
}

module.exports = {
    verifyData,
    verifyId,
    verifyUser,
    verifyEmail,
    verifyName,
    verifyPassword,
} 