import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";

class Book extends Model{
    public id!: number;
    public title!: string;
    public price!: number;
    public description!: string;
    public type!: string;
    public totalCopies?: number;

    public author!: number;
}


Book.init(
    {
        id: {
            type: DataTypes.NUMBER,
            autoIncrement: true,
            allowNull: false
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        price: {
            type: DataTypes.NUMBER,
            allowNull: false
        },
        type: {
            type: DataTypes.STRING,
            // enum or options [ "ebook", "hardcopy", "both" ]
        }
    }, 
    {
        sequelize,
        tableName: "books",
    }
);

export default Book;