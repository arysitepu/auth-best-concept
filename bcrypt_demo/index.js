const bcrypt = require('bcrypt');
const hashPassword = async (pw) =>{
    const hash = await bcrypt.hash(pw,12)
    console.log('>>>', salt)
    console.log('>>>', hash)
}
const login = async (pw, hashedPw) => {
    const result = await bcrypt.compare(pw, hashedPw)
    if(result){
        console.log('login sucess')
    }else{
        console.log('incorect password')
    }
}
hashPassword('chicken') //$2b$12$tkIzJ9GJnClkuXr3LUnsqu2p92Mp4HKH9g6smUL6h0amscrlSI6SK
login('chicken', '$2b$12$tkIzJ9GJnClkuXr3LUnsqu2p92Mp4HKH9g6smUL6h0amscrlSI6SK')