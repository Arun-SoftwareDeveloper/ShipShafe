import mongoose, { Schema, type Document, type Types } from 'mongoose';
import type { EmailDeliveryStatus, EmailEventId } from '@shipshape/email-engine';

export interface INotificationPreference extends Document {
  userId: Types.ObjectId;
  accountSecurity: boolean;
  workspaceAndProjects: boolean;
  backgroundJobs: boolean;
  systemAlerts: boolean;
  digestMode: 'immediate' | 'daily_digest';
}

const notificationPreferenceSchema = new Schema<INotificationPreference>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    accountSecurity: { type: Boolean, default: true },
    workspaceAndProjects: { type: Boolean, default: true },
    backgroundJobs: { type: Boolean, default: true },
    systemAlerts: { type: Boolean, default: true },
    digestMode: { type: String, enum: ['immediate', 'daily_digest'], default: 'immediate' },
  },
  { timestamps: true }
);

export const NotificationPreferenceModel = mongoose.model<INotificationPreference>(
  'NotificationPreference',
  notificationPreferenceSchema
);

export interface IInAppNotification extends Document {
  userId: Types.ObjectId;
  workspaceId?: Types.ObjectId;
  eventId: EmailEventId;
  title: string;
  message: string;
  link: string;
  read: boolean;
  createdAt: Date;
}

const inAppNotificationSchema = new Schema<IInAppNotification>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace' },
    eventId: { type: String, required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    link: { type: String, default: '/' },
    read: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

inAppNotificationSchema.index({ userId: 1, read: 1, createdAt: -1 });

export const InAppNotificationModel = mongoose.model<IInAppNotification>(
  'InAppNotification',
  inAppNotificationSchema
);

export interface IEmailDeliveryLog extends Document {
  idempotencyKey: string;
  userId: Types.ObjectId;
  workspaceId?: Types.ObjectId;
  eventId: EmailEventId;
  templateId: string;
  recipientEmail: string;
  status: EmailDeliveryStatus;
  retryCount: number;
  providerMessageId?: string;
  providerError?: string;
  createdAt: Date;
  updatedAt: Date;
}

const emailDeliveryLogSchema = new Schema<IEmailDeliveryLog>(
  {
    idempotencyKey: { type: String, required: true, unique: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', index: true },
    eventId: { type: String, required: true },
    templateId: { type: String, required: true },
    recipientEmail: { type: String, required: true },
    status: {
      type: String,
      enum: ['QUEUED', 'PROCESSING', 'PROVIDER_ACCEPTED', 'DELIVERED', 'BOUNCED', 'REJECTED', 'FAILED'],
      default: 'QUEUED',
    },
    retryCount: { type: Number, default: 0 },
    providerMessageId: { type: String },
    providerError: { type: String },
  },
  { timestamps: true }
);

emailDeliveryLogSchema.index({ createdAt: -1 });

export const EmailDeliveryLogModel = mongoose.model<IEmailDeliveryLog>(
  'EmailDeliveryLog',
  emailDeliveryLogSchema
);
