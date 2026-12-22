import mongoose, { Schema, Model, Document } from "mongoose";

export interface IFavorite extends Document {
  product: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const favoriteSchema = new Schema<IFavorite>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const Favorite: Model<IFavorite> =
  mongoose.models?.Favorite ||
  mongoose.model<IFavorite>("Favorite", favoriteSchema);

export default Favorite;
