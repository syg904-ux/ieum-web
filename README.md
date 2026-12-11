# 이음 웹 데모

이웃에게 물건을 빌리고 빌려주는 P2P 대여 앱 **이음**의 웹 빌드입니다.

- 주소: https://syg904-ux.github.io/ieum-web/
- 이 저장소에는 `flutter build web --release --base-href /ieum-web/` 결과물만 들어 있습니다.
  소스 코드는 비공개 저장소에 있습니다.
- 결제·보증금 기능은 아직 꺼져 있습니다(1월 재개 예정).
- 웹에서는 카메라 QR 인식·푸시 알림 등 일부 기기 기능이 제한됩니다.

## 웹 빌드 갱신 방법

```bash
cd my_app
flutter build web --release --base-href /ieum-web/
cp -a build/web/. ../ieum-web/   # 이 저장소
cd ../ieum-web && git add -A && git commit -m "build: 웹 빌드 갱신" && git push
```
