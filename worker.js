export default {
  async fetch(request) {
    const html = getBlockPageHTML();
    return new Response(html, {
      status: 403,
      headers: {
        "Content-Type": "text/html;charset=UTF-8",
        "Cache-Control": "no-store",
      },
    });
  },
};

function getBlockPageHTML() {
  return `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>กรุณาอัพเดท macOS</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif;
      background: #1c1c1e;
      color: #f2f2f7;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }

    .card {
      background: #2c2c2e;
      border-radius: 20px;
      max-width: 560px;
      width: 100%;
      padding: 40px 36px;
      box-shadow: 0 24px 64px rgba(0,0,0,0.5);
      border: 1px solid #3a3a3c;
    }

    .icon-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 72px;
      height: 72px;
      background: #ff3b30;
      border-radius: 18px;
      margin-bottom: 24px;
    }

    .icon-wrap svg {
      width: 36px;
      height: 36px;
      fill: #fff;
    }

    h1 {
      font-size: 24px;
      font-weight: 700;
      line-height: 1.3;
      margin-bottom: 10px;
      color: #f2f2f7;
    }

    .subtitle {
      font-size: 15px;
      color: #aeaeb2;
      line-height: 1.6;
      margin-bottom: 28px;
    }

    .divider {
      height: 1px;
      background: #3a3a3c;
      margin: 28px 0;
    }

    .section-title {
      font-size: 13px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #636366;
      margin-bottom: 16px;
    }

    .steps {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .steps li {
      display: flex;
      align-items: flex-start;
      gap: 14px;
    }

    .step-num {
      flex-shrink: 0;
      width: 28px;
      height: 28px;
      background: #0a84ff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 700;
      color: #fff;
      margin-top: 1px;
    }

    .step-text {
      font-size: 15px;
      line-height: 1.6;
      color: #e5e5ea;
    }

    .step-text strong {
      color: #f2f2f7;
    }

    .step-text .shortcut {
      display: inline-block;
      background: #3a3a3c;
      border: 1px solid #48484a;
      border-radius: 6px;
      padding: 1px 7px;
      font-size: 13px;
      font-family: "SF Mono", "Menlo", monospace;
      color: #aeaeb2;
      margin: 0 2px;
    }

    .note {
      margin-top: 28px;
      background: #1c1c1e;
      border-left: 3px solid #ff9f0a;
      border-radius: 0 10px 10px 0;
      padding: 14px 16px;
      font-size: 13px;
      color: #aeaeb2;
      line-height: 1.6;
    }

    .note strong {
      color: #ff9f0a;
    }

    .footer {
      margin-top: 28px;
      font-size: 12px;
      color: #48484a;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="icon-wrap">
      <!-- Shield with exclamation -->
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 1L3 5v6c0 5.25 3.75 10.15 9 11.35C17.25 21.15 21 16.25 21 11V5L12 1zm0 10h-1V7h2v4h-1zm1 4h-2v-2h2v2z"/>
      </svg>
    </div>

    <h1>การเข้าถึงถูกบล็อก</h1>
    <p class="subtitle">
      อุปกรณ์ของคุณใช้งาน macOS เวอร์ชันที่ไม่ได้รับการอัพเดท
      ซึ่งอาจมีช่องโหว่ด้านความปลอดภัย กรุณาอัพเดทระบบปฏิบัติการก่อนเข้าใช้งาน
    </p>

    <div class="divider"></div>

    <p class="section-title">วิธีอัพเดท macOS</p>
    <ol class="steps">
      <li>
        <span class="step-num">1</span>
        <span class="step-text">
          คลิกที่ไอคอน <strong>Apple () </strong> มุมบนซ้ายของหน้าจอ
        </span>
      </li>
      <li>
        <span class="step-num">2</span>
        <span class="step-text">
          เลือก <strong>System Settings…</strong>
          (หรือ <strong>System Preferences…</strong> บน macOS เก่า)
        </span>
      </li>
      <li>
        <span class="step-num">3</span>
        <span class="step-text">
          คลิก <strong>General</strong> แล้วเลือก <strong>Software Update</strong>
        </span>
      </li>
      <li>
        <span class="step-num">4</span>
        <span class="step-text">
          กด <strong>Update Now</strong> หรือ <strong>Upgrade Now</strong>
          เพื่อดาวน์โหลดและติดตั้งเวอร์ชันล่าสุด
        </span>
      </li>
      <li>
        <span class="step-num">5</span>
        <span class="step-text">
          หลังติดตั้งเสร็จและรีสตาร์ทเครื่องแล้ว
          <strong>โหลดหน้านี้ใหม่</strong> เพื่อเข้าใช้งานต่อ
        </span>
      </li>
    </ol>

    <div class="note">
      <strong>หมายเหตุ:</strong> หากคุณใช้งานอยู่ในองค์กร กรุณาติดต่อ IT Support
      ก่อนทำการอัพเดทระบบ
    </div>

    <p class="footer">หากมีข้อสงสัย กรุณาติดต่อผู้ดูแลระบบ</p>
  </div>
</body>
</html>`;
}
