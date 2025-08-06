
const sheetUrl = 'https://docs.google.com/spreadsheets/d/1VBeo7Bf114ILR0vjHAv5qMOs-3ALAeBBguA1VQBJITU/gviz/tq?tqx=out:json';

async function loadMessages() {
    const res = await fetch(sheetUrl);
    const text = await res.text();
    const json = JSON.parse(text.substring(47).slice(0, -2));
    const rows = json.table.rows.map(r => r.c.map(c => c ? c.v : ''));
    
    const grouped = {};
    rows.forEach(([name, phone, message, date, reply]) => {
        if (!grouped[phone]) grouped[phone] = [];
        grouped[phone].push({ name, message, date, reply });
    });

    const container = document.getElementById('messages-container');
    container.innerHTML = '';

    Object.entries(grouped).forEach(([phone, messages]) => {
        const div = document.createElement('div');
        div.className = 'group';

        const phoneDiv = document.createElement('div');
        phoneDiv.className = 'phone';
        phoneDiv.textContent = `کاربر ${messages[0].name} (${phone})`;
        div.appendChild(phoneDiv);

        messages.forEach(m => {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message';
            msgDiv.textContent = `پیام: ${m.message}`;
            div.appendChild(msgDiv);

            if (m.reply) {
                const replyDiv = document.createElement('div');
                replyDiv.className = 'message';
                replyDiv.style.background = '#e0f7fa';
                replyDiv.textContent = `پاسخ: ${m.reply}`;
                div.appendChild(replyDiv);
            }
        });

        const replyBox = document.createElement('div');
        replyBox.className = 'reply-box';
        replyBox.innerHTML = `
            <input type="text" placeholder="پاسخ...">
            <button>ارسال</button>
        `;
        replyBox.querySelector('button').onclick = () => {
            const input = replyBox.querySelector('input').value;
            if (input) alert('پاسخ ارسال شد (در نسخه نهایی ذخیره می‌شود):\n' + input);
        };

        div.appendChild(replyBox);
        container.appendChild(div);
    });
}

loadMessages();
