import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
import Profile from "./Profile";
import OTP from "./OTP";


class User extends Model {
  public id!: number;
  public name!: string;
  public email!: string;
  public password!: string;
  public googleId?: string;

  public role!: string;          // reader, author, admin
  public created_at!: Date;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    googleId: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    role: {
      type: DataTypes.ENUM("author", "reader", "admin"),
      allowNull: false,
      defaultValue: "reader",
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: new Date(),
    }
  },
  {
    sequelize,
    tableName: "users",
    modelName: "User",
  }
);


User.hasOne(Profile, {
  foreignKey: 'profileId',
  as: "profile"
});

User.hasMany(OTP, {
  foreignKey: "userId",
  as: "otps",
})

export default User;