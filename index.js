// index.js

import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import express from 'express';
import http from 'http';

// --- 1. Define your GraphQL Schema ("The Menu") ---
// The 'typeDefs' (type definitions) describe the shape of your data.
// We define a 'Book' type and a 'Query' type that says we can ask for 'books'.
const typeDefs = `#graphql
  type Book {
    title: String
    author: String
  }

  type Query {
    books: [Book]
  }
`;

// --- 2. Create your Data Source ---
// In a real app, this would be a database. For this example, it's just an array.
const books = [
  {
    title: 'The Awakening',
    author: 'Kate Chopin',
  },
  {
    title: 'City of Glass',
    author: 'Paul Auster',
  },
];

// --- 3. Create your Resolvers ("The Implementation") ---
// Resolvers are functions that return the data for the schema.
// The name of the function ('books') must match the field in the schema ('books').
const resolvers = {
  Query: {
    books: () => books,
  },
};

// --- 4. Set up the Server ---
const app = express();
const httpServer = http.createServer(app);

// Create an instance of ApolloServer, passing in our schema and resolvers.
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start the server and apply the express middleware.
await server.start();
app.use('/graphql', express.json(), expressMiddleware(server));

// --- 5. Start Listening for Requests ---
await new Promise((resolve) => httpServer.listen({ port: 4000 }, resolve));
console.log(`🚀 Server ready at http://localhost:4000/graphql`);