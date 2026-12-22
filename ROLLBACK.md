# 되돌리기 방법 (v0.6.0g1-beta)

문제가 생기면 베타 저장소에서 f1 버전의 아래 4개 파일을 함께 복원하세요.

- `index.html`
- `app.js`
- `beta-guard.js`
- `sw.js`

주의:

- 네 파일을 함께 되돌려야 합니다. 일부만 되돌리면 버전이 섞여 앱이 멈출 수 있습니다.
- `sw.js`를 되돌릴 때는 캐시 이름을 이전과 다른 새 이름(예: `haru-beta-20261222-v060g1-rollback1`)으로 바꿔야 기존 캐시가 정리됩니다.
- 새 파일 5개(schema.js, validation.js, ledger.js, storage.js, backup.js)는 f1에서 로드되지 않으므로 저장소에 남아 있어도 동작에 영향이 없습니다.
- 사이트 데이터(IndexedDB)는 삭제하지 마세요. 기록이 사라집니다.
