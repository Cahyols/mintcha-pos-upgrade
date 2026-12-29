// Adds a "Share / Print" button to the receipt and turns the receipt
// into a 576px-wide PNG (80mm thermal paper at 203dpi).
(function () {
  const box = document.getElementById("receiptContent");
  if (!box) return;
 
  const WIDTH = 576, PAD = 12, FONT = "monospace";
  let file = null;
 
  // Read the receipt as lines of text; "---" marks a dashed divider.
  function readLines() {
    const lines = [];
    let text = "";
    const flush = () => {
      const t = text.replace(/\s+/g, " ").trim();
      if (t) lines.push(t);
      text = "";
    };
    (function walk(node) {
      if (node.nodeType === 3) { text += node.textContent; return; }
      if (node.nodeType !== 1) return;
      if (node.matches("button, .close, .receipt-barcode")) return;
      if (node.tagName === "BR") return flush();
      const block = node.tagName === "DIV";
      if (block) flush();
      node.childNodes.forEach(walk);
      if (block) flush();
      if (node.matches(".receipt-header, .receipt-body")) lines.push("---");
    })(box);
    flush();
    return lines;
  }
 
  function wrap(ctx, line) {
    const out = [];
    let cur = "";
    for (const ch of line) {
      if (ctx.measureText(cur + ch).width > WIDTH - PAD * 2) {
        const cut = cur.lastIndexOf(" ");
        out.push(cut > 0 ? cur.slice(0, cut) : cur);
        cur = cut > 0 ? cur.slice(cut + 1) : "";
      }
      cur += ch;
    }
    out.push(cur);
    return out;
  }
 
  function draw() {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const rows = [];
    readLines().forEach((line, i) => {
      if (line === "---") return rows.push({ divider: true, h: 24 });
      const brand = i === 0;
      const bold = brand || /^Total:/.test(line);
      const size = brand ? 44 : /^Total:/.test(line) ? 34 : 26;
      const font = `${bold ? "bold " : ""}${size}px ${FONT}`;
      ctx.font = font;
      wrap(ctx, line).forEach(t => rows.push({ t, font, center: brand, h: size + 10 }));
    });
 
    canvas.width = WIDTH;
    canvas.height = rows.reduce((sum, r) => sum + r.h, PAD * 2 + 40);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000";
    ctx.textBaseline = "top";
 
    let y = PAD;
    rows.forEach(r => {
      if (r.divider) {
        for (let x = PAD; x < WIDTH - PAD; x += 16) ctx.fillRect(x, y + 10, 9, 2);
      } else {
        ctx.font = r.font;
        ctx.textAlign = r.center ? "center" : "left";
        ctx.fillText(r.t, r.center ? WIDTH / 2 : PAD, y);
      }
      y += r.h;
    });
    return canvas;
  }
 
  function share() {
    if (!file) return;
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file] }).catch(err => {
        if (err.name !== "AbortError") alert("Could not share: " + err.message);
      });
    } else {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(file);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }
  }
 
  // Runs each time a receipt is written into the box. The image is prepared
  // now because iPad Safari only allows sharing straight after a tap.
  new MutationObserver(() => {
    if (!box.querySelector(".receipt-footer") || box.querySelector(".share-receipt-btn")) return;
    file = null;
    draw().toBlob(blob => { file = new File([blob], "receipt.png", { type: "image/png" }); });
 
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "share-receipt-btn";
    btn.textContent = "🖨️ Share / Print";
    btn.style.cssText = "display:block;width:100%;margin-top:12px;padding:13px;background:#fff;color:#111;border:1px solid #111;cursor:pointer;";
    btn.onclick = share;
    box.querySelector(".receipt-footer").appendChild(btn);
  }).observe(box, { childList: true });
})();
 