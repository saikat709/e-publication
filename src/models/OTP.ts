import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class OTP extends Model {
    public id!: number;
    public value!: number;
    public createdOn!: Date;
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
        }
    },
    {
        sequelize,
        tableName: 'otp',
    }
);

export default OTP;