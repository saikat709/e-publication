import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
import { CATEGORIES } from "../utils/constants";
import Book from "./Book";


class Category extends Model{
    public id!: number;
    public name!: string;
}

Category.init({
    id: {
        type: DataTypes.NUMBER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    name: {
        type: DataTypes.ENUM(...CATEGORIES),
        allowNull: false
    }
}, {
    sequelize,
    tableName: "category",
    timestamps: true,
});


Category.hasMany(Book, {
    foreignKey: "categoryId",
    as: "books"
});

Book.belongsTo(Category, {
    foreignKey: "categoryId",
    as: "category"
});

export default Category;