import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class PushSubscription extends Model{
    public id!: number;
    public token!: string;
};
    
PushSubscription.init({
    id: {
        type: DataTypes.NUMBER,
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
    tableName: 'profile',
    timestamps: true,
});

export default PushSubscription;

//  or sequalize.init({ })