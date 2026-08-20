import { gql } from 'graphql-tag';

const typeDefs = gql`
 type User {
    id: ID!
    name: String!
    email: String!
    password: String!
    role: String!
    createdAt: String!
 }

 type AuthPayload{
    token: String!
    user: User!
 }

 type Query{
    me: User
    users: [User]!
 }

 type Mutation {
    register(
        name: String!
        email: String!
        password: String!
    ) : AuthPayload!

    login (
        email: String!
        password: String!
    ): AuthPayload!

    deleteUser(id: ID!): String!

    updateRole (
        userId: ID!
        role: String!
    ) : User!
 }
`

export default typeDefs;