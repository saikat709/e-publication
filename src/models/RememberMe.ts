import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
import User from "./User";

class RememberMe extends Model{
    public id!: number;
    public token!: string;
};
    
RememberMe.init({
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    token: {
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    sequelize,
    tableName: 'remember_me',
    timestamps: true,
});

RememberMe.belongsTo(User, {
    foreignKey: "userId",
    as: "user",
});

User.hasOne(RememberMe, {
    foreignKey: "userId",
    as: "rememberMeToken",
});

export default RememberMe;