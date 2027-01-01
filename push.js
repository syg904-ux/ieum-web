// 이음 푸시 알림 구독 도우미 (Flutter 앱에서 불러서 써요)
window.ieumPush = {
  // 알림을 허용받고 구독 정보를 JSON 글자로 돌려줘요.
  // 못 쓰는 환경이면 'unsupported', 허용을 거절하면 'denied',
  // 서비스 워커 등록·구독에 실패하면 'failed' 를 돌려줘요.
  subscribe: async function (vapidKey) {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      return 'unsupported';
    }
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return 'denied';

    // GitHub Pages 처럼 하위 경로(/ieum-web/)에 놓여도 동작하도록
    // 이 페이지 기준 상대 경로로 등록해요. (scope 는 스크립트 폴더(/ieum-web/) — 절대 경로
    // '/ieum-push/' 는 스크립트 경로 밖이라 브라우저가 SecurityError 로 거부했어요)
    let reg;
    try {
      const scope = new URL('./', window.location.href).pathname;
      reg = await navigator.serviceWorker.register(
        new URL('push-sw.js', window.location.href).href,
        { scope: scope },
      );
      await navigator.serviceWorker.ready;
    } catch (e) {
      return 'failed';
    }

    try {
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
    } catch (e) {
      return 'failed';
    }
  },
};
