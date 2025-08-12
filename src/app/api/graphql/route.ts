import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServer } from "@apollo/server";
import { NextRequest } from "next/server";
import { gql } from "graphql-tag";
import { createUser, currentUser, deleteUser, getAllUsers, getUser, loginUser, updateUserProfile, updateUserRole } from "./resolvers/user";
import { addProduct, createSale, getProductById, getProducts } from "./resolvers/products";

const typeDefs = gql`
  type Query {
    currentUser: User,
    getAllUsers(role: String): [User],
    getUser(id: String!): User,
    getProducts(category: String, search: String): [Product],
    getProductById(id: String!): Product,
  }
  type Mutation {
    loginUser(userCred: String!, password: String!): Boolean,
    createUser(name: String!, username: String!, email: String!, password: String!, role: String!): User,
    updateUserRole(userId: String!, role: String!): Boolean,
    updateUserProfile(userId: String, username: String, name: String, email: String, avatar: String): Boolean,
    deleteUser(userId: String!): Boolean,
    addProduct(title: String!, description: String!, category: String!, price: Float!, stock: Int!, imageUrl: String!): Product,
    createSale(id: String!, quantity: Int): Sale,
  }
  type User {
    id: String,
    name: String,
    username: String,
    email: String,
    role: String,
    avatar: String,
  }
  type Product {
    id: String,
    title: String,
    description: String,
    category: String,
    price: Float,
    stock: Int,
    imageUrl: String,
    sales: [Sale],
  }
  type Sale {
    id: String,
    productId: String,
    quantity: Int,
    createdAt: String,
  }
`;

const resolvers = {
  Query: {
    currentUser: currentUser,
    getUser: getUser,
    getAllUsers: getAllUsers,
    getProducts: getProducts,
    getProductById: getProductById,
  },
  Mutation: {
    loginUser: loginUser,
    createUser: createUser,
    updateUserRole: updateUserRole,
    updateUserProfile: updateUserProfile,
    deleteUser: deleteUser,
    addProduct: addProduct,
    createSale: createSale,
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