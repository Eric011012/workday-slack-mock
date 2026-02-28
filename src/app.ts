import pkg from '@slack/bolt';
const { App } = pkg; // 这种写法在 nodenext 下兼容性最好
import * as dotenv from 'dotenv';
import { getEmployeeData } from './workdayService.js'; // 注意：ESM 模式必须加 .js 后缀

dotenv.config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN as string,
  signingSecret: process.env.SLACK_SIGNING_SECRET as string,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN as string
});

// 1. 监听斜杠命令 /workday
app.command('/workday', async ({ command, ack, say }) => {
  await ack();
  await say({
    blocks: [
      {
        "type": "section",
        "text": { "type": "mrkdwn", "text": "🔎 *请选择要查询的员工：*" }
      },
      {
        "type": "actions",
        "elements": [
          {
            "type": "button",
            "text": { "type": "plain_text", "text": "查询我的年假" },
            "action_id": "view_pto_balance",
            "value": "WD123" // 模拟当前用户是张三
          }
        ]
      }
    ]
  });
});

// 2. 处理按钮点击事件
app.action('view_pto_balance', async ({ body, ack, client, action }) => {
  await ack();
  
  if (action.type === 'button') {
    const worker = await getEmployeeData(action.value as string);
    
    // 使用 Block Kit 更新或发送详细信息
    await client.chat.postMessage({
      channel: (body as any).container.channel_id,
      text: `Workday 数据已同步`,
      blocks: [
        {
          "type": "header",
          "text": { "type": "plain_text", "text": "🏢 Workday 员工信息卡" }
        },
        {
          "type": "section",
          "fields": [
            { "type": "mrkdwn", "text": `*姓名:*\n${worker?.name}` },
            { "type": "mrkdwn", "text": `*职位:*\n${worker?.position}` },
            { "type": "mrkdwn", "text": `*剩余年假:*\n${worker?.pto_balance} 天` }
          ]
        }
      ]
    });
  }
});

(async () => {
  await app.start();
  console.log('⚡️ Workday-Slack Mock App 正在运行！');
})();