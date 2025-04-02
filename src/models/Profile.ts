import { DataTypes, Model } from "sequelize";
import User from "./User";
import sequelize from "../config/database";

class Profile extends Model{
    public id!: number;
};

Profile.init({
    id: {
        type: DataTypes.NUMBER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    }
}, {
    sequelize,
    tableName: 'profile',
});

Profile.belongsTo(User, {
    foreignKey: 'userId',
    as: "user",
});


User.hasOne(Profile, {
  foreignKey: 'profileId',
  as: "profile"
});


export default Profile;