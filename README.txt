คู่มือการใช้งาน Smart Farm Dashboard (Blynk IoT)
================================================
โครงสร้างไฟล์ภายในโฟลเดอร์:
1. index.html      - หน้าแรกสำหรับ Login ตรวจสอบ User (V4) และ Password (V5) จาก Blynk
2. dashboard.html  - หน้าแสดงสถานะและควบคุม V0, V1, V2, V3 พร้อมปุ่ม Logout
3. config.js       - ไฟล์แยกสำหรับเก็บ Blynk Template ID, Auth Token และ Virtual Pins
4. style.css       - ไฟล์ตกแต่งธีม Smart Farm พื้นหลังสีฟ้าไล่เฉด ภูเขาหิมะ ฟอนต์ TH Sarabun และปุ่มอนิเมชั่น

หมายเหตุสำคัญเรื่อง Token:
- ในไฟล์ config.js ตั้งค่า AUTH_TOKEN เริ่มต้นเป็น "TMPL6w3wMjSlW" ตามที่ระบุมา
- หากทดสอบแล้ว Blynk API แจ้ง Invalid Token ให้เปิดไฟล์ config.js แล้วเปลี่ยนค่า AUTH_TOKEN เป็น "Device Auth Token" (รหัส 32 หลัก) ของอุปกรณ์ iot1 ในหน้า Blynk Console ครับ
