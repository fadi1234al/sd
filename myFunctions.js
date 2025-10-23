// myFunctions.js
$(document).ready(function() {
  $(".toggleDetails").click(function() {
    $(this).closest('tr').next('.details').toggle();
  });
});

function validateAndSubmit() {
  let name = document.getElementById("appName").value.trim();
  let company = document.getElementById("companyName").value.trim();
  let url = document.getElementById("appURL").value.trim();
  let description = document.getElementById("description").value.trim();

  const nameRegex = /^[A-Za-z]+$/;
  const companyRegex = /^[A-Za-z]+$/;

  if (!nameRegex.test(name)) {
    alert("اسم التطبيق يجب أن يكون أحرف إنكليزية فقط بدون فراغات.");
    return;
  }
  if (!companyRegex.test(company)) {
    alert("اسم الشركة يجب أن يكون أحرف إنكليزية فقط.");
    return;
  }
  if (!url.startsWith("http")) {
    alert("الرجاء إدخال رابط صحيح.");
    return;
  }
  if (description.length < 10) {
    alert("الرجاء كتابة وصف كافٍ للتطبيق.");
    return;
  }

  alert("تم إرسال البيانات بنجاح!");
  window.location.href = "apps.html";
}
