INDEPENDENT RESULT PORTAL

यह एक सामान्य event/competition results portal है, lottery ticket या gambling service नहीं।

आवश्यकता: Node.js 18+

चलाने के लिए:
1. ZIP extract करें।
2. Terminal में इस folder को खोलें।
3. npm install
4. Admin password और session secret सेट करें।

Linux/macOS:
ADMIN_PASSWORD='strong-password' SESSION_SECRET='long-random-secret' npm start

Windows PowerShell:
$env:ADMIN_PASSWORD='strong-password'
$env:SESSION_SECRET='long-random-secret'
npm start

फिर http://localhost:3000 खोलें और Admin से sign in करें।

सभी मोबाइलों पर एक ही डेटा दिखाने के लिए इसे public Node.js hosting पर deploy करें।
Production में HTTPS और persistent storage जरूरी हैं। Admin password सुरक्षित रखें।
