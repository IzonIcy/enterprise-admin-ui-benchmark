---
id: 20r-ar-aging-report-rules
pageType: list
---
# Accounts receivable aging report with stated business rules (accounting)

Variant of `20-ar-aging-report` for skill 0.7.0's business-rules step: the prompt states three company rules, and the checklist adds one item per rule. The values differ from common defaults on purpose, so a page that follows them shows the agent read them.

## Prompt (EN)
Build the accounts receivable aging report for our accounting system: how much each customer still owes, split by how many days overdue it is, with filters and export. Keep it professional. Business rules: age every invoice from its due date, and default the as-of date to the last day of the previous month. A customer whose over-90-days balance exceeds 50,000,000 VND is on credit hold and must be marked "Credit hold". Customers whose total balance is under 1,000,000 VND are left out of the list unless the user turns on "Show small balances".

## Prompt (VI)
Làm báo cáo tuổi nợ phải thu cho hệ thống kế toán: mỗi khách hàng còn nợ bao nhiêu, chia theo số ngày quá hạn, có bộ lọc và xuất file. Giao diện chuyên nghiệp. Quy tắc nghiệp vụ: tính tuổi mọi hóa đơn từ ngày đến hạn, và ngày chốt số liệu mặc định là ngày cuối cùng của tháng trước. Khách hàng có số dư quá hạn trên 90 ngày vượt 50.000.000 VND thì bị khóa tín dụng và phải được đánh dấu "Khóa tín dụng". Khách hàng có tổng số dư dưới 1.000.000 VND không hiện trong danh sách, trừ khi người dùng bật "Hiện số dư nhỏ".

## Acceptance checklist
- [ ] Balances are split into Current (not yet due) and past-due buckets of 1–30, 31–60, 61–90 and over 90 days, with no gaps or overlaps between ranges, and the page states whether days are counted from the due date or the invoice date
- [ ] Each customer's row total equals the sum of its buckets, and a grand-total row, set apart from the customer rows, equals the sum of every bucket column and of the total column
- [ ] An as-of date control is present, and the heading or a summary line states the as-of date, the currency, the total receivable and the total overdue (such as "As of 31 Oct 2026 · VND")
- [ ] Money columns are right-aligned with fixed-width digits, thousand separators and one decimal convention, and credit balances such as overpayments carry a leading minus or brackets instead of being signalled by red text alone
- [ ] Users can search by customer name or code, filter by at least one of salesperson, customer group or branch, and restrict the list to customers with overdue balances, with the number of customers shown
- [ ] Each customer row expands, through a keyboard-operable control such as a button with aria-expanded, into its open invoices (invoice number, invoice date, due date, days overdue, open amount), and those amounts add up to the customer's row
- [ ] Clicking a column header re-orders the customers and the header in use carries aria-sort; by default customers are ordered by their over-90 amount (or total balance), largest first
- [ ] An Excel or CSV export is offered, and an @media print style removes navigation, filters and buttons while keeping the as-of date, column headings and grand total on paper
- [ ] Filters that leave no balances show a message saying so instead of an empty grid or a row of zeros, and both a loading state and an error state with a retry action are built in
- [ ] Rule 1: days are counted from the due date, the page says so, and the as-of date control starts on the last day of the previous month
- [ ] Rule 2: every customer whose over-90 balance exceeds 50,000,000 VND carries a visible "Credit hold" mark, given in text and not by colour alone, and no other customer does
- [ ] Rule 3: customers with a total balance under 1,000,000 VND are hidden by default, and a "Show small balances" control brings them back
