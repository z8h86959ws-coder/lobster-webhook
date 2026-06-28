export default async function handler(req, res) {
  if (req.method === 'POST') {
    console.log('收到消息:', JSON.stringify(req.body).substring(0,200));
    
    try {
      await fetch('http://43.139.105.119:28900/webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(req.body)
      });
    } catch(e) {
      console.log('转发失败:', e.message);
    }
    
    return res.status(200).json({ status: 'ok' });
  
  }
  res.status(200).json({ status: 'ok' });
}
