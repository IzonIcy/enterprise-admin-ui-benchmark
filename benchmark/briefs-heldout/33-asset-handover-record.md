---
id: 33-asset-handover-record
pageType: detail
---
# Asset handover record (IT asset management)

## Prompt (EN)
Build the asset handover record screen for our internal system: the record made when the company hands laptops, phones and similar equipment to an employee. It must be ready to print. Keep it professional.

## Prompt (VI)
Làm màn hình biên bản bàn giao tài sản cho hệ thống nội bộ: biên bản lập khi công ty giao laptop, điện thoại và các thiết bị tương tự cho nhân viên sử dụng. Biên bản phải in ra được ngay. Giao diện chuyên nghiệp.

## Acceptance checklist
- [ ] The record states its number, the date and place of handover, the handing-over side (the company, represented by a named person with position and department, such as the IT department) and the receiving employee (full name, employee ID, position and department)
- [ ] Each asset line gives the asset tag, the asset type and model, the serial number (or IMEI for a phone), the condition at handover in words (such as "New, sealed box" or "Used - scratch on lid, battery 87%"), the accessories handed over with it (such as charger, bag or SIM card) and the asset's value, with the number of items and their total value stated below the list
- [ ] Asset tags, serial numbers and IMEIs are shown in full on screen and in print, never cut off with an ellipsis, and stay inside their column rather than overflowing it
- [ ] The record states the employee's obligations (use the assets for work, keep them safe, report loss or damage promptly, compensate for loss or damage caused by their own fault, and return every asset in its recorded condition when leaving the company or when asked) and how many copies are made and who keeps each (such as "Made in 2 copies, each party keeps 1")
- [ ] Above the signatures the employee confirms in a sentence that they have received the listed assets in the stated condition, and both the company's representative and the employee have a signature space with their printed full name, position and date
- [ ] The record's status is shown in text (such as Draft, Awaiting signature, Signed or Returned); once signed, the asset list offers no edit control, and the page shows when and by whom the record was signed
- [ ] In print preview the app's navigation and buttons are hidden, the record fits A4 portrait, and the signature area is kept in one piece (both parties side by side, not split across a page break) with enough blank height to sign by hand
- [ ] The asset list is a table with column header cells, condition and status are never conveyed by colour or icon alone, and every action (such as Print, Send for signature or Record return) is a real button with a visible text label that can be reached and used with the keyboard
- [ ] A loading state, an error state with a retry action, and a state for a record that cannot be found are built in, each explained in plain words rather than a blank page or a raw error code
