import jwt from 'jsonwebtoken'

const generateToken = (user) => {
    if (!user) {
        return null;
    }

    return jwt.sign({ userId: user._id.toString(), role: user.role },
        process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    }
    )
}

export default generateToken;