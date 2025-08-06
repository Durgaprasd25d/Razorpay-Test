const express = require("express")
const crypto = require("crypto")
const Invoice = require("../models/Invoice")

const router = express.Router()

// Razorpay Webhook
router.post("/razorpay", async (req, res) => {
  try {
    const signature = req.headers["x-razorpay-signature"]
    const body = JSON.stringify(req.body)

    // Verify webhook signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
      .update(body)
      .digest("hex")

    if (signature !== expectedSignature) {
      console.log("Invalid webhook signature")
      return res.status(400).json({ success: false, error: "Invalid signature" })
    }

    const event = req.body
    console.log("Webhook event received:", event.event)

    // Handle invoice paid event
    if (event.event === "invoice.paid") {
      const invoiceId = event.payload.invoice.entity.id
      const paymentId = event.payload.payment.entity.id

      console.log(`Processing payment for invoice ${invoiceId} with payment ${paymentId}`)

      // Update invoice status in database
      const updatedInvoice = await Invoice.findOneAndUpdate(
        { razorpayInvoiceId: invoiceId },
        {
          status: "paid",
          paymentId,
          paidAt: new Date(),
        },
        { new: true },
      )

      if (updatedInvoice) {
        console.log(`Invoice ${invoiceId} marked as paid with payment ${paymentId}`)
      } else {
        console.log(`Invoice ${invoiceId} not found in database`)
      }
    }

    res.json({ success: true })
  } catch (error) {
    console.error("Webhook error:", error)
    res.status(500).json({ success: false, error: error.message })
  }
})

module.exports = router
