const axios = require('axios');

const API_KEY = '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';
const BASE_URL = 'https://openrouter.ai/api/v1';

// 测试可用模型
async function testModels() {
  try {
    const response = await axios.get(`${BASE_URL}/models`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('可用模型列表：');
    response.data.data.forEach(model => {
      console.log(`- ${model.id}`);
    });
  } catch (error) {
    console.error('获取模型列表失败：', error.response?.data || error.message);
  }
}

// 测试特定模型
async function testChatCompletion() {
  try {
    const response = await axios.post(`${BASE_URL}/chat/completions`, {
      model: 'openai/gpt-4o', // 尝试使用GPT-4o作为替代
      messages: [
        { role: 'system', content: '你是一个助手' },
        { role: 'user', content: '你好' }
      ]
    }, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000', // 可能需要的Referer头
        'X-Title': 'PromptElevator' // 可能需要的Title头
      }
    });
    console.log('\n聊天完成测试结果：');
    console.log(response.data.choices[0].message.content);
  } catch (error) {
    console.error('\n聊天完成测试失败：', error.response?.data || error.message);
  }
}

testModels().then(() => testChatCompletion());