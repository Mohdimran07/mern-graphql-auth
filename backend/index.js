import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'
import { ApolloServer } from '@apollo/server';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { expressMiddleware } from '@as-integrations/express5';

import connectDB from "./config/db.js";
import typeDefs from './graphql/typeDefs.js'
import resolvers from "./graphql/resolvers.js";

dotenv.config();

const PORT = process.env.PORT || 5050;
const app = express();

connectDB()

app.use(cors({
    origin: process.env.CLIENT_URL
}));
app.use(express.json());

const server = new ApolloServer({
    schema: buildSubgraphSchema({ typeDefs, resolvers }),
});
// Note you must call `start()` on the `ApolloServer`
// instance before passing the instance to `expressMiddleware`
await server.start();

app.use(
    '/graphql',
    cors(),
    express.json(),
    expressMiddleware(server),
);

// start the Express server
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});