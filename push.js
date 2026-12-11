// 이음 푸시 알림 구독 도우미 (Flutter 앱에서 불러서 써요)
window.ieumPush = {
  // 알림을 허용받고 구독 정보를 JSON 글자로 돌려줘요.
  // 못 쓰는 환경이면 'unsupported', 허용을 거절하면 'denied' 를 돌려줘요.
  subscribe: async function (vapidKey) {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      return 'unsupported';
    }
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return 'denied';

    // Flutter 자체 서비스 워커와 겹치지 않도록 다른 범위로 등록해요
    const reg = await navigator.serviceWorker.register('push-sw.js', { scope: '/ieum-push/' });
    await navigator.serviceWorker.ready;

    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      const pad = '='.repeat((4 - (vapidKey.length % 4)) % 4);
      const base64 = (vapidKey + pad).replace(/-/g, '+').replace(/_/g, '/');
      const raw = atob(base64);
      const key = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) key[i] = raw.charCodeAt(i);
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: key,
      });
    }
    return JSON.stringify(sub);
  },
};
