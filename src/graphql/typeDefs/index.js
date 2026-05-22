const { gql } = require("apollo-server");

const typeDefs = gql`

  type Poet {
    poet_code: ID!
    first_name: String
    surname: String
    address: String
    postcode: String
    telephone_number: String
    poems: [Poem]
  }

  type Poem {
    poem_code: ID!
    poem_title: String
    poem_contents: String
    poet_code: ID
  }

  type Publication {
    publication_code: ID!
    title: String
    price: Float
  }

  type Customer {
    customer_code: ID!
    first_name: String
    surname: String
    address: String
    postcode: String
    telephone_number: String
  }

  type Sale {
    sale_code: ID!
    sale_date: String
    amount: Float
    customer_code: ID
  }

  type PoemPublication {
    poem_code: ID!
    publication_code: ID!
  }

  type SalePublication {
    sale_code: ID!
    publication_code: ID!
  }

  type poet_poem_vw {
    poet_code: ID
    first_name: String
    surname: String
    poem_code: ID
    poem_title: String
    poem_contents: String
  }

  type Query {

    # Poet
    poets: [Poet]
    poet(poet_code: ID!): Poet

    # Poem
    poems: [Poem]
    poem(poem_code: ID!): Poem

    # Publication
    publications: [Publication]
    publication(publication_code: ID!): Publication

    # Customer
    customers: [Customer]
    customer(customer_code: ID!): Customer

    # Sale
    sales: [Sale]
    sale(sale_code: ID!): Sale

    # Junction tables
    poemPublications: [PoemPublication]
    salePublications: [SalePublication]

    # PoetPoem (join of Poet and Poem)
    poetPoems: [poet_poem_vw]
    poetPoem(poet_code: ID!): [poet_poem_vw]

  }

  type Mutation {

    addPoet(
      first_name: String,
      surname: String,
      address: String,
      postcode: String,
      telephone_number: String
    ): Poet

    updatePoet(
      poet_code: ID!,
      first_name: String,
      surname: String,
      address: String,
      postcode: String,
      telephone_number: String
    ): Poet

    deletePoet(poet_code: ID!): ID!

    addPoem(
      poem_title: String,
      poem_contents: String,
      poet_code: ID
    ): Poem

    updatePoem(
      poem_code: ID!,
      poem_title: String,
      poem_contents: String,
      poet_code: ID
    ): Poem

    deletePoem(poem_code: ID!): ID!

    addPublication(
      title: String,
      price: Float
    ): Publication

    updatePublication(
      publication_code: ID!,
      title: String,
      price: Float
    ): Publication

    deletePublication(publication_code: ID!): ID!

    addCustomer(
      first_name: String,
      surname: String,
      address: String,
      postcode: String,
      telephone_number: String
    ): Customer

    updateCustomer(
      customer_code: ID!,
      first_name: String,
      surname: String,
      address: String,
      postcode: String,
      telephone_number: String
    ): Customer

    deleteCustomer(customer_code: ID!): ID!

    addSale(
      sale_date: String,
      amount: Float,
      customer_code: ID
    ): Sale

    updateSale(
      sale_code: ID!,
      sale_date: String,
      amount: Float,
      customer_code: ID
    ): Sale

    deleteSale(sale_code: ID!): ID!

    addPoemPublication(
      poem_code: ID!,
      publication_code: ID!
    ): PoemPublication

    deletePoemPublication(
      poem_code: ID!,
      publication_code: ID!
    ): ID!

    addSalePublication(
      sale_code: ID!,
      publication_code: ID!
    ): SalePublication

    deleteSalePublication(
      sale_code: ID!,
      publication_code: ID!
    ): ID!
  }

`;

module.exports = typeDefs;
