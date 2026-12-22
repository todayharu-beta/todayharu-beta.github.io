if (window.HARU_BETA_OK) {
  (() => {
    const core = window.HaruCore;
    const { versions, S, backupDay, validAmount } = core;
    // Ledger foundation v1: retain the existing spend collection and signed amounts.
    // Legacy records are interpreted on read; no bulk migration or second ledger.
    function ledgerView(id, row) {
      const source = id.startsWith("hs_") ? "space" : id.startsWith("oh_") ? "couple" : "today";
      return { version: versions.ledger, transactionId: id, source, kind: row.amt < 0 ? "refund" : "expense" };
    }
    function ledgerDuplicate(rows, id, row) {
      return rows.some(x => x.id !== id && x.date === row.date && Number(x.amt) === row.amt);
    }
    const ledgerPending = new Set();
    core.createPut = (collection, storageConfirm, toast, fail) => {
      const put = async (l, id, d, restoring = false) => {
        const col = collection();
        if (!col) {
          toast("아직 저장소에 연결되지 않았습니다.");
          return false;
        }
        let lock = null;
        try {
          if (l === "spend" && !restoring) {
            if (!backupDay(d.date) || !validAmount(d.amt)) {
              toast("거래 날짜와 금액을 확인해 주세요."); return false;
            }
            lock = JSON.stringify([d.date, d.amt]);
            if (ledgerPending.has(lock)) { lock = null; toast("같은 금액을 저장 중입니다."); return false; }
            ledgerPending.add(lock);
            const old = S.spend.find(x => x.id === id);
            if ((!old || old.date !== d.date || Number(old.amt) !== d.amt) && ledgerDuplicate(S.spend, id, d)) {
              if (!await storageConfirm("같은 날짜와 금액의 거래가 있습니다. 별도 거래로 저장할까요?", "별도 저장", "취소")) return false;
            }
            d = { ...d, ledger: ledgerView(id, d) };
          }
          await col(l).doc(id).set(d);
          return true;
        } catch (e) {
          fail(e);
          return false;
        } finally {
          if (lock !== null) ledgerPending.delete(lock);
        }
      };
      return put;
    };
  })();
}
