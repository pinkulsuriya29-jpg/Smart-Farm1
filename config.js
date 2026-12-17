// การตั้งค่า Blynk API Key และ Virtual Pins
const BLYNK_CONFIG = {
    TEMPLATE_ID: "5ykccqFcHkzPd2SpoQj3pErkY9jWSXTn",
    TEMPLATE_NAME: "iot1",
    AUTH_TOKEN: "5ykccqFcHkzPd2SpoQj3pErkY9jWSXTn", // หากมี Auth Token 32 หลักของ Device ให้นำมาเปลี่ยนตรงนี้
    SERVER: "https://sgp1.blynk.cloud/external/api",
    PINS: {
        STATUS_SWITCH: "V0", // button1(v0) สำหรับการแสดงสถานะเปิดปิด
        PUMP_STATUS: "V1",   // Temp1(v1) สำหรับการแสดงการเปิดปิดปั๊มน้ำ
        TEMP_VALUE: "V2",    // button2(v2) สำหรับการแสดงสถานะอุณหภูมิ
        HUMID_VALUE: "V3",   // Temp2(v3) สำหรับการแสดงสถานะความชื้น
        LOGIN_USER: "V4",    // user จาก Blynk
        LOGIN_PASS: "V5"     // password จาก Blynk
    },
    REFRESH_INTERVAL_MS: 3000 // ดึงข้อมูลอัปเดตทุกๆ 3 วินาที
};
