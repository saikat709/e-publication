import { Sequelize } from "sequelize";
import sequelize from "../config/database";

const makeMigration = async () => {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true }).then( ( val: Sequelize ) => {
        console.log("Successfully migrated");
    }).catch( err => {
        console.error("An error occured: ", err );
    });
};

makeMigration();