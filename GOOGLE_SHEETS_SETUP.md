# Connect the contact form to Google Sheets

The "Learn More" form posts submissions to a Google Apps Script attached to your
Google Sheet. One-time setup, free, no server needed.

## 1. Create the sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new spreadsheet
   (e.g. **48 Pershing Leads**).
2. In row 1 add headers: `Date | First Name | Last Name | Phone | Email | Message`

## 2. Add the Apps Script

1. In the sheet, open **Extensions → Apps Script**.
2. Delete any code there and paste this:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    String(data.firstName || "").slice(0, 100),
    String(data.lastName || "").slice(0, 100),
    String(data.phone || "").slice(0, 20),
    String(data.email || "").slice(0, 255),
    String(data.message || "").slice(0, 2000),
  ]);
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true })
  ).setMimeType(ContentService.MimeType.JSON);
}
```

3. Click **Save** (disk icon).

## 3. Deploy as a web app

1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**, authorize when prompted, and copy the **Web app URL**
   (it looks like `https://script.google.com/macros/s/AKfycb.../exec`).

## 4. Paste the URL into the site

Open `src/components/ContactFormDialog.tsx` and set:

```ts
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycb.../exec";
```

Done — every form submission now appends a row to your sheet.

> Note: if you later edit the Apps Script code, use **Deploy → Manage deployments →
> Edit → New version**, otherwise the old code keeps running.
