const express = require("express")
const Invoice = require("../models/Invoice")

const router = express.Router()

// Track order by tracking ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params
    console.log(`Tracking order with ID: ${id}`)

    const order = await Invoice.findOne({ trackingId: id })

    if (!order) {
      console.log(`Order not found for tracking ID: ${id}`)
      return res.status(404).json({ success: false, error: "Order not found" })
    }

    console.log(`Order found: ${order.trackingId}`)
    res.json({
      success: true,
      order: {
        trackingId: order.trackingId,
        razorpayInvoiceId: order.razorpayInvoiceId,
        productTitle: order.productTitle,
        amount: order.amount,
        status: order.status,
        buyerName: order.buyerName,
        buyerEmail: order.buyerEmail,
        buyerPhone: order.buyerPhone,
        createdAt: order.createdAt,
        paidAt: order.paidAt,
        shippedAt: order.shippedAt,
        deliveredAt: order.deliveredAt,
      },
    })
  } catch (error) {
    console.error("Error tracking order:", error)
    res.status(500).json({ success: false, error: error.message })
  }
})

module.exports = router
