    const $ = id => document.getElementById(id);
    const PRESETS = {
      "Soft": { x: 0, y: 12, b: 30, s: -6, o: 35 },
      "Hard": { x: 6, y: 6, b: 0, s: 0, o: 60 },
      "Glow": { x: 0, y: 0, b: 40, s: 4, o: 70 },
      "Long": { x: 0, y: 30, b: 60, s: -10, o: 25 },
    };

    function hexToRgba(hex, a) {
      const n = parseInt(hex.slice(1), 16);
      return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${a})`;
    }

    function update() {
      const x = +$("x").value, y = +$("y").value, b = +$("b").value, s = +$("s").value, o = +$("o").value;
      $("vx").textContent = x; $("vy").textContent = y; $("vb").textContent = b; $("vs").textContent = s; $("vo").textContent = o;
      const inset = $("inset").checked ? "inset " : "";
      const shadow = `${inset}${x}px ${y}px ${b}px ${s}px ${hexToRgba($("c").value, o / 100)}`;
      $("box").style.boxShadow = shadow;
      $("stage").classList.toggle("dark", $("dark").checked);
      $("css").textContent = `box-shadow: ${shadow};`;
    }

    $("presets").innerHTML = Object.keys(PRESETS).map(n => `<button>${n}</button>`).join("");
    $("presets").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      const p = PRESETS[b.textContent];
      $("x").value = p.x; $("y").value = p.y; $("b").value = p.b; $("s").value = p.s; $("o").value = p.o;
      update();
    });

    ["x","y","b","s","o","c","inset","dark"].forEach(id => $(id).addEventListener("input", update));

    $("copy").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText($("css").textContent); } catch {}
      $("copy").textContent = "Copied ✓"; setTimeout(() => $("copy").textContent = "Copy CSS", 1200);
    });

    update();
  
