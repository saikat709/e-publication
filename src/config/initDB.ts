// import User from "../models/User";
// import sequelize from "./database";

// sequelize.sync({ force: true })  // ⚠️ This will reset DB every time
// .then(async () => {
//     console.log('Database synced');
//     await User.create({ name: 'John Doe', email: 'john@example.com', password: 'securepass' });
//     console.log('Sample user inserted');
// })
// .catch(err => {
//     console.error('Error syncing database:', err)
// });

// SyntaxError: Cannot use import statement outside a module
// ts-node src/config/initDB.ts