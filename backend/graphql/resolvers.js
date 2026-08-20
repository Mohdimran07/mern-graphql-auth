import bcrypt from 'bcryptjs';

import User from '../models/User.js'
import generateToken from '../utils/generateToken.js';

import { requireAdmin, requireAuth } from '../middleware/authorization.js';

const resolvers = {
    Query: {
        me: async (_, args, { user }) => {
            requireAuth(user);

            return User.findById(user.userId)
        },

        users: async (_, args, { user }) => {
            requireAdmin(user);

            return User.find();
        }
    },

    Mutation: {
        register: async (_, { name, email, password }) => {
            const existingUser = await User.findOne({ email });

            if (existingUser) {
                throw new Error('User already exists');
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await User.create({
                name, email, password: hashedPassword
            })

            const token = generateToken(user)

            return {
                token, user
            }
        },

        login: async (_, { email, password }) => {
            const user = await User.findOne({ email });

            if (!user) {
                throw new Error("Invalid credentials");
            }

            const isValidPassword =
                await bcrypt.compare(
                    password,
                    user.password
                );

            if (!isValidPassword) {
                throw new Error("Invalid credentials");
            }

            const token = generateToken(user);

            return {
                token,
                user,
            };
        },

        deleteUser: async (_, { id }, { user }) => {
            requireAdmin(user);

            await User.findByIdAndDelete(id);

            return "User deleted successfully";
        },

        updateRole: async (
            _,
            { userId, role },
            { user }
        ) => {
            requireAdmin(user);

            if (!["USER", "ADMIN"].includes(role)) {
                throw new Error("Invalid role");
            }

            return User.findByIdAndUpdate(
                userId,
                { role },
                { new: true }
            );
        },
    },
}

export default resolvers;