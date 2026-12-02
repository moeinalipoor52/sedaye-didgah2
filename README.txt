# صدای دیدگاه — نسخه بدون رمز ورود

## فایل‌های سایت
- `index.html`: ساختار صفحه
- `style.css`: ظاهر و پس‌زمینه
- `script.js`: اسلایدها و رفتار فرم

## انتشار در GitHub Pages
1. فایل‌های `index.html`، `style.css` و `script.js` را در ریشه مخزن `sedaye-didgah` بارگذاری کنید.
2. اگر GitHub پرسید، گزینه جایگزینی فایل‌های هم‌نام را انتخاب کنید.
3. Commit changes را بزنید.
4. در Settings > Pages، Branch را روی `main` و پوشه را روی `/(root)` بگذارید و Save کنید.

## دریافت دیدگاه‌ها با Google Apps Script
1. محتوای `AppsScript-Code.gs` را در پروژه Apps Script قرار دهید.
2. تابع `setup` را یک‌بار اجرا و مجوزها را تأیید کنید.
3. وب‌اپ را Deploy کنید: Execute as: Me؛ Who has access: Anyone.
4. اگر URL وب‌اپ تغییر کرد، مقدار `action` در فرم داخل `index.html` را با URL جدید `/exec` جایگزین کنید.
5. برای تغییر نسخه پس از ویرایش Apps Script، Manage deployments > Edit > New version > Deploy را انتخاب کنید.

نکته: برگه مدیریتی Google Sheets خصوصی است؛ لینک آن را عمومی نکنید. این فرم نام نمایشی اختیاری می‌گیرد و اطلاعات شخصی غیرضروری نخواهید.
