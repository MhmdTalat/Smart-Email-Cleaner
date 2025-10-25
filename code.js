function deleteEmailsBySender() {
  // اطلب من المستخدم إدخال البريد المطلوب حذفه
  var sender = Browser.inputBox("أدخل البريد الإلكتروني الذي تريد حذف رسائله (مثال: notifications@github.com):");

  if (!sender) {
    Browser.msgBox("❌ لم يتم إدخال بريد إلكتروني. العملية أُلغيت.");
    return;
  }

  // حدد المدة الزمنية (اختياري)
  var days = Browser.inputBox("أدخل عدد الأيام للاحتفاظ بالرسائل الحديثة (مثلاً 365):");
  if (!days) days = 365;

  // صيغة البحث
  var searchQuery = `from:${sender} newer_than:${days}d`;
  var batchSize = 100;
  var totalDeleted = 0;

  Browser.msgBox("⏳ جاري البحث عن الرسائل من: " + sender);

  while (true) {
    var threads = GmailApp.search(searchQuery, 0, batchSize);
    if (threads.length === 0) {
      Logger.log('No more emails found. Total deleted: ' + totalDeleted);
      break;
    }

    for (var i = 0; i < threads.length; i++) {
      threads[i].moveToTrash();
    }

    totalDeleted += threads.length;
    Utilities.sleep(1000); // لتفادي تجاوز الحد
  }

  Browser.msgBox("✅ تم حذف " + totalDeleted + " محادثة من " + sender);
}
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index');
}

function deleteEmails(sender, days) {
  var searchQuery = `from:${sender} newer_than:${days}d`;
  var batchSize = 100;
  var totalDeleted = 0;

  while (true) {
    var threads = GmailApp.search(searchQuery, 0, batchSize);
    if (threads.length === 0) break;
    for (var i = 0; i < threads.length; i++) {
      threads[i].moveToTrash();
    }
    totalDeleted += threads.length;
    Utilities.sleep(1000);
  }

  return `✅ تم حذف ${totalDeleted} رسالة من ${sender}`;
}



