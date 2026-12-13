# Testing Checklist – Aura Wellness Studio

Run `npm install`, `npm run dev` and `npm run build`. Complete this checklist in the browser at mobile, tablet and desktop widths. Replace the Actual Result and Status fields after performing each test.

| Feature             | Steps                                          | Expected result | Actual result | Status |
|---------------------|------------------------------------------------|---|---|---|
| Main navigation     | Open each header link          | Correct page loads and active link is highlighted | To test | Not tested |
| Mobile menu         | Open menu, select a link, press Escape | Menu opens and closes correctly | To test | Not tested |
| Services            | Open Services page                     | Eight services render | To test | Not tested |
| Search              | Search for “facial”                    | Matching service appears | To test | Not tested |
| Category filter     | Select a category                      | Only matching category appears | To test | Not tested |
| Sorting             | Choose price low-to-high               | Prices are sorted ascending | To test | Not tested |
| Service details     | Open a service card                    | Correct details and booking link appear | To test | Not tested |
| Booking step 1      | Continue without selecting a service   | Validation message appears | To test | Not tested |
| Booking date        | Choose a past date or Sunday           | Past date is blocked; Sunday is rejected | To test | Not tested |
| Booking time        | Choose an available time               | Selected time is highlighted | To test | Not tested |
| Customer validation | Enter invalid name/email/phone         | Field-level messages appear | To test | Not tested |
| Booking review      | Complete previous steps                | Correct summary appears | To test | Not tested |
| Confirmation        | Confirm a valid booking                | Reference and summary appear | To test | Not tested |
| Persistence         | Refresh after booking                  | Booking remains in My Bookings | To test | Not tested |
| Cancellation        | Cancel a confirmed booking             | Status changes to Cancelled | To test | Not tested |
| Contact form        | Submit invalid and valid data                   | Errors or demo success message appear | To test | Not tested |
| Legal pages         | Open Terms and Privacy                          | Both pages load | To test | Not tested |
| 404                 | Open an unknown URL                             | Styled not-found page appears | To test | Not tested |
| Responsive layout   | Test 320, 375, 414, 768, 1024, 1280 and 1440px  | No horizontal overflow or overlap | To test | Not tested |
| Keyboard            | Navigate with Tab and use menu Escape          | Controls remain usable | To test | Not tested |
| Production build | Run `npm run build` | Build completes without errors | Build completed successfully in 1.56 seconds. | Pass |

## Manual review notes
- Check the browser console for warnings and errors.
- Test a second booking on the same service, date and time to confirm the slot becomes unavailable.
- Test booking a different service at the same time. Current demo slot blocking is scoped to the selected service.
- Test cancellation and confirm the cancelled slot becomes selectable again.
- Confirm all external image URLs load, or replace them with local licensed assets.
