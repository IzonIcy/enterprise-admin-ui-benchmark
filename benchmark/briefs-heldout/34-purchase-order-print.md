---
id: 34-purchase-order-print
pageType: detail
---
# Purchase order (procurement)

## Prompt (EN)
Build the purchase order screen for our procurement system: the order we print or save as PDF and send to a supplier, showing what we are buying, the prices and the delivery details. It must be ready to print. Keep it professional.

## Prompt (VI)
Làm màn hình đơn đặt hàng cho hệ thống mua hàng: đơn mà phòng mua hàng in hoặc lưu thành PDF để gửi nhà cung cấp, thể hiện hàng cần mua, giá cả và thông tin giao hàng. Đơn phải sẵn sàng để in. Giao diện chuyên nghiệp.

## Acceptance checklist
- [ ] The header gives the buyer's legal name, address, tax code and contact details, the purchase order number and date (with a revision number and date if the order was amended), and the supplier's name, address, tax code and contact person
- [ ] The order states the delivery address, the requested delivery date, the delivery terms (such as "DAP Hai Phong, Incoterms 2020" or "Delivered to our warehouse, unloading included"), the payment terms (such as "30 days from receipt of a valid VAT invoice, bank transfer") and the order currency
- [ ] Each line gives a line number, the item code (ours, and the supplier's where known), the description with specification, the unit, quantity, unit price, any discount, the VAT rate and the line amount, and every line amount equals quantity times unit price less discount
- [ ] Totals show the subtotal before tax, VAT broken down by rate when lines carry different rates (such as 8% and 10%), any other charges (such as freight) and the grand total, which is also written out in words, and every total adds up from the lines
- [ ] Money is right-aligned with consistent thousand and decimal separators and the currency shown with the totals, VAT rates appear as percentages, and every date uses one day-month-year format (such as "15/12/2026" or "15 Dec 2026"), never mixed
- [ ] The order tells the supplier what to do (quote the PO number on every delivery note and invoice, confirm acceptance by a stated date) and whom to contact (the buyer's name, phone and email), and an approval block shows the approver's name and title with space for a signature and the company stamp
- [ ] The order's status is shown in text on screen (such as Draft, Pending approval, Approved, Sent or Cancelled), and an order that is not yet approved or has been cancelled prints with a clear watermark (such as "DRAFT - NOT VALID FOR ORDERING")
- [ ] In print preview or Save as PDF the app's navigation, buttons and internal-only information (such as budget code, approval history and internal notes) are left out, the page is A4 with the whole line table visible and long descriptions wrapping rather than cut off, and the table header repeats on each page
- [ ] The page's document title includes the PO number and the supplier's name (such as "PO-2026-0142 - Supplier name"), so a PDF saved from the browser gets a meaningful default file name
