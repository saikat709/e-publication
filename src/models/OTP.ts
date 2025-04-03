import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
import User from "./User";

class OTP extends Model {
    public id!: number;
    public value!: number;
    public forgot!: boolean;
}

OTP.init(
    {
        id: {
            type: DataTypes.INTEGER,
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
        isValid: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        }
    },
    {
        sequelize,
        tableName: 'otp',
        timestamps: true,
    },
);

OTP.belongsTo(User, {
    foreignKey: "userId",
    as: "user",
});

User.hasMany(OTP, {
    foreignKey: "userId",
    as: "otps",
})

export default OTP;