import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
import { type } from "os";
import User from "./User";

class OTP extends Model {
    public id!: number;
    public value!: number;
    public createdOn!: Date;
    public forgot!: boolean;
}

OTP.init(
    {
        id: {
            type: DataTypes.NUMBER,
            autoIncrement: true,
            allowNull: false,
            primaryKey: true
        },
        value: {
            type: DataTypes.NUMBER,
            autoIncrement: false,
            defaultValue: 1000,
            validate: { min: 1000, max: 9999 }
        },
        createdOn: {
            type: DataTypes.DATE,
            defaultValue: new Date(),
        },
        isValid: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        }
    },
    {
        sequelize,
        tableName: 'otp',
    }
);

OTP.belongsTo(User, {
    foreignKey: "userId",
    as: "user",
});

export default OTP;