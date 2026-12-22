window.HARU_BETA_OK = HARU_BETA_ALLOWED(location) && ["/", "/index.html"].includes(location.pathname);
if (!window.HARU_BETA_OK) document.addEventListener("DOMContentLoaded", () => {
 document.body.replaceChildren(Object.assign(document.createElement("p"), {textContent:"베타 전용 주소가 아닙니다. 실행을 차단했습니다. 별도 호스트의 루트에서 실행하세요."}));
});
else document.addEventListener("DOMContentLoaded", () => {
 const b=document.createElement("div"); b.textContent="개발 베타 V0.6.0g2 · 테스트 데이터만 사용";
 b.style.cssText="position:sticky;top:0;z-index:9999;background:#754a16;color:white;text-align:center;padding:5px;font-size:12px";
 document.body.prepend(b);
});
