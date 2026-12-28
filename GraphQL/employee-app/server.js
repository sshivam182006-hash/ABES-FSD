import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { GraphQLError } from 'graphql';

// 1. Data (kept in memory, so it resets on restart)
let employees = [
  { id: '1', name: 'Aisha Khan', department: 'HR', salary: 45000 },
  { id: '2', name: 'Rahul Verma', department: 'IT', salary: 60000 },
];

let nextId = 3;

// 2. Schema: what a client is allowed to ask for
const typeDefs = `#graphql
  type Employee {
    id: ID!
    name: String!
    department: String!
    salary: Int!
  }

  type Query {
    employees: [Employee!]!
    # ! means it's required, so if you don't provide it, you'll get an error
    employee(id: ID!): Employee
  }

  type Mutation {
    addEmployee(name: String!, department: String!, salary: Int!): Employee!
    updateEmployee(id: ID!, name: String, department: String, salary: Int): Employee!
    deleteEmployee(id: ID!): Boolean!
  }
`;

function findIndex(id) {
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) throw new GraphQLError(`No employee with id ${id}`);
  return index;
}

// 3. Resolvers: how each field gets its value
const resolvers = {
  Query: {
    employees: () => employees,
    employee: (_, { id }) => employees[findIndex(id)],
  },
  Mutation: {
    addEmployee: (_, args) => {
      const employee = { id: String(nextId++), ...args };
      employees.push(employee);
      return employee;
    },
    updateEmployee: (_, { id, ...changes }) => {
      const index = findIndex(id);
      // Ignore fields sent as null or undefined, so required values are never wiped
      const clean = Object.fromEntries(
        Object.entries(changes).filter(([, value]) => value != null)
      );
      employees[index] = { ...employees[index], ...clean };
      return employees[index];
    },
    deleteEmployee: (_, { id }) => {
      employees.splice(findIndex(id), 1);
      return true;
    },
  },
};

// 4. Start the server
const server = new ApolloServer({ typeDefs, resolvers });
const { url } = await startStandaloneServer(server, { listen: { port: 4000 } });
console.log(`Server ready at ${url}`);
