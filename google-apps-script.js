// =============================================================================
// GOOGLE APPS SCRIPT - EMAIL COLLECTION
// =============================================================================
// Copy and paste this entire code into your Google Apps Script editor
// (Extensions → Apps Script in your Google Sheet)
//
// Instructions:
// 1. Open your Google Sheet for collecting emails
// 2. Click Extensions → Apps Script
// 3. Delete any existing code
// 4. Paste this entire file
// 5. Save (Ctrl+S or Cmd+S)
// 6. Deploy as Web App (Deploy → New deployment → Web app)
// 7. Set "Execute as: Me" and "Who has access: Anyone"
// 8. Copy the deployment URL and paste it into script.js
// =============================================================================

function doPost(e) {
  try {
    // Get the active spreadsheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Parse the incoming data
    var data = JSON.parse(e.postData.contents);
    var email = data.email;
    var timestamp = data.timestamp;

    // Format the date nicely
    var date = new Date(timestamp);
    var formattedDate = Utilities.formatDate(date, Session.getScriptTimeZone(), "MM/dd/yyyy HH:mm:ss");

    // Append the data to the sheet
    sheet.appendRow([email, timestamp, formattedDate]);

    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Email added to waitlist'
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      'status': 'error',
      'message': error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Test function to verify the script works
function test() {
  var testData = {
    postData: {
      contents: JSON.stringify({
        email: 'test@example.com',
        timestamp: new Date().toISOString()
      })
    }
  };

  var result = doPost(testData);
  Logger.log(result.getContent());
}
