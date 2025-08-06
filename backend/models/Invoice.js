const mongoose = require("mongoose")

const InvoiceSchema = new mongoose.Schema(
  {
    razorpayInvoiceId: {
      type: String,
      required: true,
      unique: true,
    },
    productId: {
      type: Number,
      required: true,
    },
    productTitle: {
      type: String,
      required: true,
    },
    productPrice: {
      type: Number,
      required: true,
    },
    productImage: {
      type: String,
      required: true,
    },
    buyerName: {
      type: String,
      required: true,
    },
    buyerEmail: {
      type: String,
      required: true,
    },
    buyerPhone: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: "INR",
    },
    status: {
      type: String,
      enum: ["created", "paid", "cancelled", "shipped", "delivered"],
      default: "created",
    },
    paymentId: {
      type: String,
    },
    invoiceUrl: {
      type: String,
      required: true,
    },
    trackingId: {
      type: String,
      unique: true,
    },
    paidAt: {
      type: Date,
    },
    shippedAt: {
      type: Date,
    },
    deliveredAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
)

module.exports = mongoose.model("Invoice", InvoiceSchema)
