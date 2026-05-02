import mongoose, { Schema, Document } from 'mongoose';

export interface IItem extends Document {
  brand: string;
  itemModel: string;
  color: string;
  description: string;
  imagePath: string;
  embedding: number[];
  createdAt: Date;
}


const ItemSchema: Schema = new Schema({
  brand: { type: String, default: 'Unknown' },
  itemModel: { type: String, default: 'Unknown' },
  color: { type: String, default: 'Unknown' },
  description: { type: String, default: '' },
  imagePath: { type: String, required: true },
  embedding: { type: [Number], required: true },
  createdAt: { type: Date, default: Date.now }
});

// Explicitly export the model, avoiding internal property conflicts
const Item = mongoose.model<IItem>('Item', ItemSchema);
export default Item;
