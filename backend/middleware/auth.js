import jwt from 'jsonwebtoken'

const authenticate = (req) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        console.log('Missing authHeader')
        return null;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        console.log('Missing Token!')
        return null;
    }

    try {
        return jwt.verify(token, process.env.JWT_SECRET)
    } catch (error) {
        console.log("Something went wrong while decoding token")
        return null
    }
}

export default authenticate