import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServer } from "@apollo/server";
import { NextRequest } from "next/server";
import { gql } from "graphql-tag";
import { createUser, currentUser, deleteUser, loginUser, updateUserProfile, updateUserRole } from "./resolvers/user";

const typeDefs = gql`
  type Query {
    loginUser(userCred: String!, password: String!): Boolean,
    currentUser: User,
    updateUserRole(userId: String!, role: String!): Boolean,
    updateUserProfile(userId: String, username: String, name: String, email: String, avatar: String): Boolean,
    deleteUser(userId: String!): Boolean,
  }
  type Mutation {
    createUser(name: String!, username: String!, email: String!, password: String!): User,
    updateUserRole(userId: String!, role: String!): Boolean,
    updateUserProfile(userId: String, username: String, name: String, email: String, avatar: String): Boolean,
    deleteUser(userId: String!): Boolean
  }
  type User {
    id: String,
    name: String,
    username: String,
    email: String,
    role: String,
    avatar: String,
  }
`;

const resolvers = {
  Query: {
    loginUser: loginUser,
    currentUser: currentUser,
  },
  Mutation: {
    createUser: createUser,
    updateUserRole: updateUserRole,
    updateUserProfile: updateUserProfile,
    deleteUser: deleteUser,
  }
};

const server = new ApolloServer({
    typeDefs,
    resolvers,
});

// Typescript: req has the type NextRequest
const handler = startServerAndCreateNextHandler<NextRequest>(server, {
    context: async req => ({ req }),
});

export { handler as GET, handler as POST };