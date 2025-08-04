import mongoose, { Document, Schema } from 'mongoose';

export interface INote {
  text: string;
  createdAt: Date;
  user: mongoose.Types.ObjectId;
}

export interface IDeal extends Document {
  title: string;
  description: string;
  value: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'INR';
  stage: 'Lead' | 'Qualified' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
  company: 'Techcurators' | 'Transcurators';
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  expectedCloseDate?: Date;
  user: mongoose.Types.ObjectId;
  notes: INote[];
  createdAt: Date;
  updatedAt: Date;
}

const DealSchema = new Schema<IDeal>({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description']
  },
  value: {
    type: Number,
    required: [true, 'Please add a deal value']
  },
  currency: {
    type: String,
    required: [true, 'Please add a currency'],
    default: 'USD',
    enum: ['USD', 'EUR', 'GBP', 'INR']
  },
  stage: {
    type: String,
    required: [true, 'Please add a stage'],
    enum: ['Lead', 'Qualified', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'],
    default: 'Lead'
  },
  company: {
    type: String,
    required: [true, 'Please specify a company'],
    enum: ['Techcurators', 'Transcurators']
  },
  clientName: {
    type: String,
    required: [true, 'Please add a client name']
  },
  clientEmail: {
    type: String,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email'
    ]
  },
  clientPhone: {
    type: String
  },
  expectedCloseDate: {
    type: Date
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  notes: [
    {
      text: {
        type: String,
        required: true
      },
      createdAt: {
        type: Date,
        default: Date.now
      },
      user: {
        type: Schema.Types.ObjectId,
        ref: 'User'
      }
    }
  ]
}, {
  timestamps: true
});

// Create index for faster queries by company
DealSchema.index({ company: 1 });

export default mongoose.models.Deal || mongoose.model<IDeal>('Deal', DealSchema); 