// 监听主线程发来的消息
self.onmessage = function(event) {
  console.log('Worker 收到:', event.data);

  // 模拟耗时计算
  const result = event.data + ' 👋 你好！当前时间：' + new Date().toLocaleTimeString();

  // 把结果发回主线程
  self.postMessage(result);
};
