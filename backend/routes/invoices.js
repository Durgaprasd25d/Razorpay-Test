const express = require("express")
const Razorpay = require("razorpay")
const PDFDocument = require("pdfkit")
const Invoice = require("../models/Invoice")

const router = express.Router()

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
})

// Create Invoice
router.post("/create", async (req, res) => {
  try {
    const { productId, buyer, product } = req.body

    // Validation
    if (!productId || !buyer || !product) {
      return res.status(400).json({ success: false, error: "Missing required fields." })
    }
    if (!buyer.name || !/^[a-zA-Z\s]+$/.test(buyer.name.trim())) {
      return res.status(400).json({
        success: false,
        error: "Buyer name is required and can only contain letters and spaces.",
      })
    }
    if (!buyer.email || !/\S+@\S+\.\S+/.test(buyer.email.trim())) {
      return res.status(400).json({ success: false, error: "Valid buyer email is required." })
    }
    if (!buyer.phone || !/^\d{10}$/.test(buyer.phone.replace(/\D/g, ""))) {
      return res.status(400).json({
        success: false,
        error: "Valid 10-digit buyer phone number is required.",
      })
    }

    // Generate tracking ID
    const trackingId = `TRK${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`

    // Create Razorpay invoice
    const invoiceData = {
      type: "invoice",
      description: `Purchase of ${product.title}`,
      partial_payment: false,
      customer: {
        name: buyer.name.trim(),
        email: buyer.email.trim(),
        contact: buyer.phone.replace(/\D/g, ""),
      },
      line_items: [
        {
          name: product.title,
          description: `Product ID: ${productId} | Tracking: ${trackingId}`,
          amount: Math.round(product.price * 100), // Convert to paise
          currency: "INR",
          quantity: 1,
        },
      ],
      sms_notify: 1,
      email_notify: 1,
      callback_url: `${process.env.FRONTEND_URL}/success`,
      callback_method: "get",
    }

    console.log("Creating Razorpay invoice...")
    const invoice = await razorpay.invoices.create(invoiceData)
    console.log("Razorpay invoice created:", invoice.id)

    // Save invoice to database
    const dbInvoice = new Invoice({
      razorpayInvoiceId: invoice.id,
      productId,
      productTitle: product.title,
      productPrice: product.price,
      productImage: product.image,
      buyerName: buyer.name.trim(),
      buyerEmail: buyer.email.trim(),
      buyerPhone: buyer.phone.replace(/\D/g, ""),
      amount: product.price,
      currency: "INR",
      status: "created",
      invoiceUrl: invoice.short_url,
      trackingId: trackingId,
    })

    await dbInvoice.save()
    console.log("Invoice saved to DB:", dbInvoice._id)

    res.json({
      success: true,
      invoiceId: invoice.id,
      invoiceUrl: invoice.short_url,
      trackingId: trackingId,
    })
  } catch (error) {
    console.error("Error creating invoice:", error)
    if (error.statusCode && error.error && error.error.description) {
      return res.status(error.statusCode).json({ success: false, error: error.error.description })
    }
    res.status(500).json({ success: false, error: error.message || "Internal server error" })
  }
})

// Get all invoices
router.get("/", async (req, res) => {
  try {
    console.log("Fetching all invoices...")
    const invoices = await Invoice.find({}).sort({ createdAt: -1 })
    console.log(`Found ${invoices.length} invoices.`)

    res.json({ success: true, invoices })
  } catch (error) {
    console.error("Error fetching invoices:", error)
    res.status(500).json({ success: false, error: error.message })
  }
})

// Get single invoice
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params
    console.log(`Fetching invoice with ID: ${id}`)

    const invoice = await Invoice.findOne({ razorpayInvoiceId: id })

    if (!invoice) {
      console.log(`Invoice not found for ID: ${id}`)
      return res.status(404).json({ success: false, error: "Invoice not found" })
    }

    console.log(`Invoice found: ${invoice.razorpayInvoiceId}`)
    res.json({
      success: true,
      invoice: {
        invoiceId: invoice.razorpayInvoiceId,
        productTitle: invoice.productTitle,
        amount: invoice.amount,
        status: invoice.status,
        buyerName: invoice.buyerName,
        buyerEmail: invoice.buyerEmail,
        paidAt: invoice.paidAt,
        trackingId: invoice.trackingId,
      },
    })
  } catch (error) {
    console.error("Error fetching invoice:", error)
    res.status(500).json({ success: false, error: error.message })
  }
})

// Download PDF
router.get("/:id/download", async (req, res) => {
  try {
    const { id } = req.params
    console.log(`Generating PDF for invoice ID: ${id}`)

    const invoice = await Invoice.findOne({ razorpayInvoiceId: id })

    if (!invoice) {
      console.log(`Invoice not found for ID: ${id}`)
      return res.status(404).json({ success: false, error: "Invoice not found" })
    }

    // Create PDF
    const doc = new PDFDocument({ margin: 50 })

    // Set response headers
    res.setHeader("Content-Type", "application/pdf")
    res.setHeader("Content-Disposition", `attachment; filename="invoice-${id}.pdf"`)

    // Pipe PDF to response
    doc.pipe(res)

    // Company Branding
    const companyName = "Qlith Innovation Private Limited"
    const companyAddress = "Plot No. 841, Rasulgarh, Bhubaneswar, Odisha 751010"
    const companyCityStateZip = "Khandagiri, Bhubaneswar, Odisha 751030"
    const companyCIN = "U62013OD2024PTC047097"
    const companyPhone = "+91 8339002015, +91 8260423793"
    const companyEmail = "official@qlith.com"

    // Company Name
    doc.fontSize(20).fillColor("#2563eb").text(companyName, 50, 50)

    // Company Address and Contact
    doc.fontSize(9).fillColor("#666666")
    doc.text(companyAddress, 50, 75)
    doc.text(companyCityStateZip, 50, 88)
    doc.text(`CIN: ${companyCIN}`, 50, 101)
    doc.text(`Phone: ${companyPhone}`, 50, 114)
    doc.text(`Email: ${companyEmail}`, 50, 127)

    // Invoice Title
    doc.fontSize(28).fillColor("#000000").text("INVOICE", 400, 50)

    // Invoice Details
    doc.fontSize(10).fillColor("#333333")
    doc.text(`Invoice ID: ${invoice.razorpayInvoiceId}`, 400, 85)
    doc.text(`Date: ${new Date(invoice.createdAt).toLocaleDateString()}`, 400, 100)
    doc.text(`Status: ${invoice.status.toUpperCase()}`, 400, 115)
    if (invoice.trackingId) {
      doc.text(`Tracking ID: ${invoice.trackingId}`, 400, 130)
    }

    // Separator Line
    doc.moveTo(50, 160).lineTo(550, 160).strokeColor("#cccccc").stroke()

    // Bill To Section
    doc.fontSize(12).fillColor("#333333").text("Bill To:", 50, 180)
    doc.fontSize(10).fillColor("#000000")
    doc.text(invoice.buyerName, 50, 200)
    doc.text(invoice.buyerEmail, 50, 215)
    doc.text(`+91 ${invoice.buyerPhone}`, 50, 230)

    // Product Details Table
    const tableTop = 270
    const tableLeft = 50
    const tableWidth = 500

    // Table Header
    doc.fontSize(12).fillColor("#333333").text("Product Details:", 50, 250)

    // Header background
    doc.rect(tableLeft, tableTop, tableWidth, 25).fillColor("#f8f9fa").stroke("#e9ecef")

    // Header text
    doc.fillColor("#333333").fontSize(10)
    doc.text("Description", tableLeft + 10, tableTop + 8)
    doc.text("Qty", tableLeft + 300, tableTop + 8)
    doc.text("Unit Price", tableLeft + 350, tableTop + 8)
    doc.text("Amount", tableLeft + 430, tableTop + 8)

    // Product row
    const rowTop = tableTop + 25
    doc.rect(tableLeft, rowTop, tableWidth, 25).fillColor("#ffffff").stroke("#e9ecef")

    doc.fillColor("#000000").fontSize(9)
    doc.text(
      invoice.productTitle.substring(0, 35) + (invoice.productTitle.length > 35 ? "..." : ""),
      tableLeft + 10,
      rowTop + 8,
    )
    doc.text("1", tableLeft + 300, rowTop + 8)
    doc.text(`₹${invoice.productPrice.toFixed(2)}`, tableLeft + 350, rowTop + 8)
    doc.text(`₹${invoice.amount.toFixed(2)}`, tableLeft + 430, rowTop + 8)

    // Total Section
    const totalTop = rowTop + 50
    doc.fontSize(12).fillColor("#333333")
    doc.text("Total Amount:", tableLeft + 350, totalTop)
    doc.fontSize(14).fillColor("#000000")
    doc.text(`₹${invoice.amount.toFixed(2)}`, tableLeft + 430, totalTop)

    // Payment Information
    if (invoice.paymentId) {
      const paymentTop = totalTop + 40
      doc.fontSize(12).fillColor("#333333").text("Payment Information:", 50, paymentTop)
      doc.fontSize(9).fillColor("#000000")
      doc.text(`Payment ID: ${invoice.paymentId}`, 50, paymentTop + 20)
      doc.text(`Paid At: ${new Date(invoice.paidAt).toLocaleString()}`, 50, paymentTop + 35)
    }

    // Tracking Information
    if (invoice.trackingId) {
      const trackingTop = invoice.paymentId ? totalTop + 100 : totalTop + 40
      doc.fontSize(12).fillColor("#333333").text("Tracking Information:", 50, trackingTop)
      doc.fontSize(9).fillColor("#000000")
      doc.text(`Tracking ID: ${invoice.trackingId}`, 50, trackingTop + 20)
      doc.text(`Order Status: ${invoice.status.toUpperCase()}`, 50, trackingTop + 35)
    }

    // "PAID" Stamp
    if (invoice.status === "paid") {
      doc.save()
      doc.translate(300, 400)
      doc.rotate(-25)
      doc.fontSize(50).fillColor("#22c55e").opacity(0.3)
      doc.text("PAID", -50, -20)
      doc.restore()
    }

    // Footer
    const footerTop = doc.page.height - 80
    doc.fontSize(9).fillColor("#666666")
    doc.text("Thank you for your business!", 50, footerTop, { align: "center", width: 500 })
    doc.text("This is a computer generated invoice and does not require a signature.", 50, footerTop + 15, {
      align: "center",
      width: 500,
    })

    doc.end()
    console.log(`PDF generated successfully for invoice ${id}`)
  } catch (error) {
    console.error("Error generating PDF:", error)
    res.status(500).json({ success: false, error: error.message })
  }
})

module.exports = router
