const db = require('../../database/db');

const resolvers = {
  Query: {
    // Poets (table: Poet)
    poets: async () => await db('Poet').select(
      'poet_code',
      'first_name',
      'surname',
      'address',
      'postcode',
      'telephone_number'
    ),
    poet: async (_, { poet_code }) => await db('Poet')
      .select(
        'poet_code',
        'first_name',
        'surname',
        'address',
        'postcode',
        'telephone_number'
      ).where('poet_code', poet_code).first(),

    // Poems (table: Poem)
    poems: async () => await db('Poem').select(
      'poem_code',
      'poem_title',
      'poem_contents',
      'poet_code'
    ),
    poem: async (_, { poem_code }) => await db('Poem')
      .select(
        'poem_code',
        'poem_title',
        'poem_contents',
        'poet_code'
      ).where('poem_code', poem_code).first(),

    // Publications (table: Publication)
    publications: async () => await db('Publication').select(
      'publication_code',
      'title',
      'price'
    ),
    publication: async (_, { publication_code }) => await db('Publication')
      .select('publication_code', 'title', 'price')
      .where('publication_code', publication_code).first(),

    // Customers (table: Customer)
    customers: async () => await db('Customer').select(
      'customer_code',
      'first_name',
      'surname',
      'address',
      'postcode',
      'telephone_number'
    ),
    customer: async (_, { customer_code }) => await db('Customer')
      .select(
        'customer_code',
        'first_name',
        'surname',
        'address',
        'postcode',
        'telephone_number'
      ).where('customer_code', customer_code).first(),

    // Sales (table: Sale)
    sales: async () => await db('Sale').select(
      'sale_code',
      'sale_date',
      'amount',
      'customer_code'
    ),
    sale: async (_, { sale_code }) => await db('Sale')
      .select('sale_code', 'sale_date', 'amount', 'customer_code')
      .where('sale_code', sale_code).first(),

    // Junctions
    poemPublications: async () => await db('Poem_Publication').select('poem_code', 'publication_code'),
    salePublications: async () => await db('Sale_Publication').select('sale_code', 'publication_code'),

    poetPoems: async () => await db('poet_poem_vw').select('*'),
    poetPoem: async (_, { poet_code }) => await db('poet_poem_vw').select('*').where('poet_code', poet_code)
  },

  Poet: {
    poems: async (poet) => await db('Poem').select('poem_code', 'poem_title', 'poem_contents', 'poet_code').where('poet_code', poet.poet_code)
  },

  Mutation: {
    // Poet
    addPoet: async (_, { first_name, surname, address, postcode, telephone_number }) => {
      const [id] = await db('Poet').insert({ first_name, surname, address, postcode, telephone_number });
      return await db('Poet').select(
        'poet_code',
        'first_name',
        'surname',
        'address',
        'postcode',
        'telephone_number'
      ).where('poet_code', id).first();
    },

    updatePoet: async (_, { poet_code, first_name, surname, address, postcode, telephone_number }) => {
      await db('Poet').where('poet_code', poet_code).update({ first_name, surname, address, postcode, telephone_number });
      return await db('Poet').select('poet_code', 'first_name', 'surname', 'address', 'postcode', 'telephone_number').where('poet_code', poet_code).first();
    },

    deletePoet: async (_, { poet_code }) => {
      await db('Poet').where('poet_code', poet_code).del();
      return poet_code;
    },

    // Poem
    addPoem: async (_, { poem_title, poem_contents, poet_code }) => {
      const [id] = await db('Poem').insert({ poem_title, poem_contents, poet_code });
      return await db('Poem').select('poem_code', 'poem_title', 'poem_contents', 'poet_code').where('poem_code', id).first();
    },

    updatePoem: async (_, { poem_code, poem_title, poem_contents, poet_code }) => {
      await db('Poem').where('poem_code', poem_code).update({ poem_title, poem_contents, poet_code });
      return await db('Poem').select('poem_code', 'poem_title', 'poem_contents', 'poet_code').where('poem_code', poem_code).first();
    },

    deletePoem: async (_, { poem_code }) => {
      await db('Poem').where('poem_code', poem_code).del();
      return poem_code;
    },

    // Publication
    addPublication: async (_, { title, price }) => {
      const [id] = await db('Publication').insert({ title, price });
      return await db('Publication').select('publication_code', 'title', 'price').where('publication_code', id).first();
    },

    updatePublication: async (_, { publication_code, title, price }) => {
      await db('Publication').where('publication_code', publication_code).update({ title, price });
      return await db('Publication').select('publication_code', 'title', 'price').where('publication_code', publication_code).first();
    },

    deletePublication: async (_, { publication_code }) => {
      await db('Publication').where('publication_code', publication_code).del();
      return publication_code;
    },

    // Customer
    addCustomer: async (_, { first_name, surname, address, postcode, telephone_number }) => {
      const [id] = await db('Customer').insert({ first_name, surname, address, postcode, telephone_number });
      return await db('Customer').select('customer_code', 'first_name', 'surname', 'address', 'postcode', 'telephone_number').where('customer_code', id).first();
    },

    updateCustomer: async (_, { customer_code, first_name, surname, address, postcode, telephone_number }) => {
      await db('Customer').where('customer_code', customer_code).update({ first_name, surname, address, postcode, telephone_number });
      return await db('Customer').select('customer_code', 'first_name', 'surname', 'address', 'postcode', 'telephone_number').where('customer_code', customer_code).first();
    },

    deleteCustomer: async (_, { customer_code }) => {
      await db('Customer').where('customer_code', customer_code).del();
      return customer_code;
    },

    // Sale
    addSale: async (_, { sale_date, amount, customer_code }) => {
      const [id] = await db('Sale').insert({ sale_date, amount, customer_code });
      return await db('Sale').select('sale_code', 'sale_date', 'amount', 'customer_code').where('sale_code', id).first();
    },

    updateSale: async (_, { sale_code, sale_date, amount, customer_code }) => {
      await db('Sale').where('sale_code', sale_code).update({ sale_date, amount, customer_code });
      return await db('Sale').select('sale_code', 'sale_date', 'amount', 'customer_code').where('sale_code', sale_code).first();
    },

    deleteSale: async (_, { sale_code }) => {
      await db('Sale').where('sale_code', sale_code).del();
      return sale_code;
    },

    // PoemPublication junction
    addPoemPublication: async (_, { poem_code, publication_code }) => {
      await db('Poem_Publication').insert({ poem_code, publication_code });
      return { poem_code, publication_code };
    },

    deletePoemPublication: async (_, { poem_code, publication_code }) => {
      await db('Poem_Publication').where({ poem_code, publication_code }).del();
      return poem_code;
    },

    // SalePublication junction
    addSalePublication: async (_, { sale_code, publication_code }) => {
      await db('Sale_Publication').insert({ sale_code, publication_code });
      return { sale_code, publication_code };
    },

    deleteSalePublication: async (_, { sale_code, publication_code }) => {
      await db('Sale_Publication').where({ sale_code, publication_code }).del();
      return sale_code;
    }
  }
};

module.exports = resolvers;
