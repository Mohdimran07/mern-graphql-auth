import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'

import connectDB from "./config/db.js";

// import gql from "graphql-tag";
// import { ApolloServer } from '@apollo/server';
// import { buildSubgraphSchema } from '@apollo/subgraph';
// import { expressMiddleware } from '@as-integrations/express5';
// import resolvers from "./resolvers.js";
// import { readFileSync } from "fs";

dotenv.config();


const PORT = process.env.PORT || 5050;
const app = express();




connectDB()

app.use(cors({
    origin: process.env.CLIENT_URL
}));
app.use(express.json());


// const typeDefs = gql(
//     readFileSync("schema.graphql", {
//         encoding: "utf-8",
//     })
// );
// const server = new ApolloServer({
//     schema: buildSubgraphSchema({ typeDefs, resolvers }),
// });
// // Note you must call `start()` on the `ApolloServer`
// // instance before passing the instance to `expressMiddleware`
// await server.start();


// start the Express server
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});