---
id: 32-goods-receipt-note
pageType: detail
---
# Goods receipt note (warehouse management)

## Prompt (EN)
Build the goods receipt note screen for our warehouse system: the note the warehouse prints when a delivery arrives from a supplier, listing the goods received with their quantities and value. It must be ready to print. Keep it professional.

## Prompt (VI)
Làm màn hình phiếu nhập kho cho hệ thống quản lý kho: phiếu mà kho in ra khi nhận hàng của nhà cung cấp, liệt kê các mặt hàng nhập kèm số lượng và giá trị. Phiếu phải in ra dùng được ngay. Giao diện chuyên nghiệp.

## Acceptance checklist
- [ ] The header names the receiving company (name and address), the note number, the receipt date, the warehouse the goods went into, the supplier (name, address and tax code) and the person who delivered the goods, and references the documents the receipt is based on (the purchase order and the supplier's delivery note or invoice, each with its number and date)
- [ ] Each line gives the item code, the item name with its specification, the unit of measure, the quantity per the supplier's document and the quantity actually received as two separate columns, the unit price and the amount, each amount equals the quantity received times the unit price, and items tracked by lot also show the lot number and expiry date
- [ ] Any line where the received quantity differs from the document quantity states the difference and its reason in words (such as "Short 2 - missing from pallet" or "Rejected 1 - damaged packaging"), and rejected goods are left out of the quantity received and the total value
- [ ] The goods lines are a table with column header cells and a totals row (total quantity and total amount) set apart from the item rows; quantities and amounts are right-aligned with consistent thousand separators, the currency is stated (such as "VND" or "₫"), and quantities in decimal units keep their decimals (such as "12,5 kg")
- [ ] The total value is also written out in words (such as "Mười hai triệu năm trăm nghìn đồng" or "Twelve million five hundred thousand dong"), and the note states how many original source documents are attached
- [ ] A signature block gives each party to the receipt its own space (such as the person who prepared the note, the deliverer, the storekeeper and the chief accountant), each with its role, room to sign by hand and the printed full name
- [ ] The note's status is shown in text (such as Draft, Posted or Cancelled); a posted note offers no control to edit its lines, and a draft or cancelled note carries a visible "DRAFT" or "CANCELLED" mark that also appears in print so it cannot pass as a final receipt
- [ ] In print preview the app's navigation, sidebar and action buttons are hidden, the note fits A4 portrait without cutting off columns, the table's header row repeats on every printed page of a long receipt, and the totals and signature block are not split across a page break
- [ ] A loading state, an error state with a retry action, and a not-found state for a note number that does not exist are built in, and each offers a way back to the list of receipts
