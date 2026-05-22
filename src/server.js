const { ApolloServer } = require("apollo-server");
const typeDefs = require("./graphql/typeDefs/index.js");
const resolvers = require("./graphql/resolvers/index.js");

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

server.listen({ port: 4000 }, () => {
  console.log("Server ready at http://localhost:4000");
});
