import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";


class Category extends Model{
    public id!: number;
}

Category.init({
    id: {
        type: DataTypes.NUMBER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    }
}, {
    sequelize,
    tableName: "category"
});

export default Category;