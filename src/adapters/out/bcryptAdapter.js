const bcrypt = require("bcrypt");
const PasswordPort = require("../../application/ports/out/passwordPort");

class BcryptAdapter extends PasswordPort {

    async comparar(password, passwordHash) {
        return await bcrypt.compare(password, passwordHash);
    }

}

module.exports = BcryptAdapter;