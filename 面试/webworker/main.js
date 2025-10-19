// 创建 worker 实例（worker.js 必须是独立文件）
const worker = new Worker('worker.js');

// 监听来自 worker 的消息
worker.onmessage = function(event) {
  document.getElementById('output').textContent = '收到来自 Worker 的消息: ' + event.data;
  console.log('主线程收到:', event.data);
};

// 点击按钮发送消息给 worker
document.getElementById('sendBtn').addEventListener('click', () => {
  const message = 'Hello, Worker!';
  console.log('主线程发送:', message);
  worker.postMessage(message);
});

// 可选：监听 worker 出错
worker.onerror = function(error) {
  console.error('Worker 出错:', error.message);
};
