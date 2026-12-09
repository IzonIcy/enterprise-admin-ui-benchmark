---
id: 21r-payslip-print-rules
pageType: detail
---
# Employee payslip with stated business rules (payroll / HRM)

Variant of `21-payslip-print` for skill 0.7.0's business-rules step: the prompt states three company rules, and the checklist adds one item per rule. The values differ from common defaults on purpose, so a page that follows them shows the agent read them.

## Prompt (EN)
Build the payslip screen for our payroll system: one employee's pay for one month with earnings, deductions and net pay, which the employee can view and print. Make it look professional. Business rules: insurance (social 8%, health 1.5%, unemployment 1%) is computed on the employee's contract salary of 12,000,000 VND, not on gross pay. Personal income tax uses a personal deduction of 15,500,000 VND plus 6,200,000 VND per dependant, and this employee has one dependant. Weekday overtime is paid at 150% of an hourly rate equal to basic salary ÷ 22 days ÷ 8 hours.

## Prompt (VI)
Làm màn hình phiếu lương cho hệ thống tính lương: lương một tháng của một nhân viên, gồm các khoản thu nhập, các khoản khấu trừ và số tiền thực lĩnh, để nhân viên xem và in ra. Trình bày chuyên nghiệp. Quy tắc nghiệp vụ: bảo hiểm (BHXH 8%, BHYT 1,5%, BHTN 1%) tính trên lương hợp đồng 12.000.000 VND của nhân viên, không tính trên tổng thu nhập. Thuế TNCN dùng mức giảm trừ bản thân 15.500.000 VND cộng 6.200.000 VND cho mỗi người phụ thuộc, và nhân viên này có một người phụ thuộc. Làm thêm giờ ngày thường được trả 150% đơn giá giờ, với đơn giá giờ bằng lương cơ bản ÷ 22 ngày ÷ 8 giờ.

## Acceptance checklist
- [ ] The slip identifies the employer (company name and tax code or address), the employee (full name, employee ID, department, job title) and the pay period together with its payment date
- [ ] Earnings are itemised — basic salary with its proration (such as "21 / 22 working days"), each allowance, and overtime as hours × rate — and Gross pay equals the sum of the earnings lines
- [ ] Deductions show the employee's social, health and unemployment insurance (each with its rate and contribution base) and personal income tax (with the taxable income it was computed on) apart from other deductions such as salary advances, and Total deductions equals their sum
- [ ] Net pay equals Gross pay minus Total deductions to the last unit and is the most prominent figure on the slip
- [ ] Amounts line up on the right with fixed-width digits and thousand separators, the currency is named, and decimals suit the currency (none for VND, two for USD) throughout
- [ ] Earnings and deductions are marked up as tables with header cells or as dt/dd label–value pairs, so a screen reader announces each amount together with its label
- [ ] A Print button is present, and the print stylesheet hides the app's sidebar, top bar and buttons, sets an A4 page with @page and keeps the earnings and deductions blocks from splitting across pages
- [ ] The bank account number is masked except for its last four digits, and the slip carries a "Confidential" marking that also appears when printed
- [ ] A period selector switches between months and the heading names the month shown; a month without a payslip shows a message saying so rather than zeros, and loading and error-with-retry states are built in
- [ ] Rule 1: social, health and unemployment insurance are 8%, 1.5% and 1% of a 12,000,000 VND contract salary (960,000, 180,000 and 120,000 VND), and the slip names that base rather than gross pay
- [ ] Rule 2: taxable income subtracts a personal deduction of 15,500,000 VND and one dependant deduction of 6,200,000 VND, and the slip shows both deductions
- [ ] Rule 3: overtime is paid at 150% of an hourly rate equal to basic salary ÷ 22 ÷ 8, and the slip shows that hourly rate or the 150% factor next to the overtime hours
