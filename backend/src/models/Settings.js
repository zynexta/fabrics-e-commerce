import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'default', unique: true },
    brandName: { type: String, default: 'U & A CREATIONS' },
    brandTagline: { type: String, default: 'by Angel Rose · Curated Textiles, Laces & Tailoring Finishes' },
    logo: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
    favicon: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
    contactPhone: { type: String, default: '+91 98765 43210' },
    whatsappNumber: { type: String, default: '919876543210' },
    whatsappEnabled: { type: Boolean, default: true },
    whatsappOnlyMode: { type: Boolean, default: false },
    email: { type: String, default: 'atelier@maisonetoffe.com' },
    address: { type: String, default: '14 Heritage Textile Arcade, Fort, Mumbai 400001' },
    hours: { type: String, default: 'Monday – Saturday · 10:30 AM – 7:30 PM IST' },
    socialLinks: {
      instagram: { type: String, default: 'https://instagram.com' },
      pinterest: { type: String, default: 'https://pinterest.com' },
    },
    currencyCode: { type: String, default: 'INR' },
    currencySymbol: { type: String, default: '₹' },
    flatShippingMinor: { type: Number, default: 15000 },
    freeShippingAboveMinor: { type: Number, default: 250000 },
    taxRatePercent: { type: Number, default: 5 },
    paymentMethods: {
      cod: { type: Boolean, default: true },
      razorpay: { type: Boolean, default: false },
    },
    reviewsEnabled: { type: Boolean, default: true },
    privacyPolicy: {
      type: String,
      default: 'We collect only the contact and order details required to fulfill studio enquiries and deliveries.',
    },
    termsConditions: {
      type: String,
      default: 'Cut-to-length fabrics, laces, and linings are measured accurately prior to dispatch.',
    },
    shippingPolicy: {
      type: String,
      default: 'Cut-to-length orders are inspected and dispatched within 2–3 business days.',
    },
    returnPolicy: {
      type: String,
      default: 'Cut-to-order textiles are eligible for return only in the event of a defect reported within 48 hours.',
    },
    seoTitle: { type: String, default: 'MAISON ÉTOFFE — Bespoke Fabrics, Laces & Tailoring Accessories' },
    seoDescription: {
      type: String,
      default: 'Discover premium fabrics, intricate laces, essential linings, and curated tailoring accessories.',
    },
  },
  { timestamps: true }
);

export const Settings = mongoose.model('Settings', settingsSchema);
