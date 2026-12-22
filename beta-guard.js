window.HARU_BETA_OK = HARU_BETA_ALLOWED(location) && ["/", "/index.html"].includes(location.pathname);
if (!window.HARU_BETA_OK) document.addEventListener("DOMContentLoaded", () => {
 document.body.replaceChildren(Object.assign(document.createElement("p"), {textContent:"베타 전용 주소가 아닙니다. 실행을 차단했습니다. 별도 호스트의 루트에서 실행하세요."}));
});
else document.addEventListener("DOMContentLoaded", () => {
 const b=document.createElement("div"); b.textContent="개발 베타 V0.7.0a · 테스트 데이터만 사용";
 b.className="betaNotice";
 if (!window.haruStarted && document.getElementById("buildWarning")) document.getElementById("buildWarning").hidden=false;
 if (!window.haruStarted && !document.getElementById("buildWarning"))
   document.body.textContent="앱 파일 버전이 다릅니다. 온라인에서 새로고침해 주세요.";
 document.body.prepend(b);
});

(self.haruBuilds ??= {})["beta-guard"] = "v070a-budget1";
