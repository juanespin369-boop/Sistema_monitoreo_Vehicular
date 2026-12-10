const jwt = require("jsonwebtoken");
const TokenPort = require("../../application/ports/out/tokenPort");

class JwtAdapter extends TokenPort {

    generar(payload) {
        return jwt.sign(
            payload,
            process.env.JWT_SECRET,
            {
                expiresIn: "2h"
            }
        );
    }

}

module.exports = JwtAdapter;