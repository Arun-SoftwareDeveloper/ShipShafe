import mongoose, { Schema, type Document } from 'mongoose';
import type { ExperienceMode } from '@shipshape/shared-types';

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  name: string;
  experienceMode: ExperienceMode;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    experienceMode: {
      type: String,
      enum: ['beginner', 'engineering'],
      default: 'beginner',
    },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<IUser>('User', userSchema);
