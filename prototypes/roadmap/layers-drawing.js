/* Isometric decision drawings for the two roadmap studies. */
function layerDrawing(index) {
  const sheets = [
    ["The path", ["Five routes", "Two tests", "A new thesis"], [0, 4, 1]],
    ["The vision", ["Local records", "Shared context", "Teams + models"], [3, 1, 5]],
    ["The bet", ["Frontier cost", "Fixed capability", "Local models"], [6, 7, 2]],
    ["The problem", ["Scattered context", "External models", "Staffing gap"], [3, 8, 5]],
    ["Why 2035", ["Signals today", "Local capacity", "2035 scenario"], [3, 2, 9]],
    ["Our company", ["Shared base", "Tune in-house", "Human review"], [2, 9, 4]],
    ["How it learns", ["Client data", "Revy review", "Released lesson"], [3, 4, 8]],
    ["One client", ["Condutta plant", "Local network", "Owner decisions"], [9, 1, 4]],
    ["Enter the demo", ["Operation", "Actions", "Data"], [1, 4, 6]],
    ["Case process", ["Research", "Revise the spec", "Prototype"], [3, 4, 10]]
  ];
  const [title, labels, symbols] = sheets[index] || sheets[0];
  const paths = [
    "M8 40h14l13-22h29m-42 22 14-10h36m-50 10h49m-49 0 14 10h33m-47-10 14 22h26",
    "M10 18l28 20 30-21M38 38l-22 19m22-19 27 19m-27-19v27 M4 12h12v12H4z M62 10h13v13H62z M32 32h12v12H32z M10 53h12v12H10z M60 52h12v12H60z",
    "M8 18h58v12H8z M8 36h58v12H8z M8 54h58v12H8z M15 24h5m-5 18h5m-5 18h5m24-36h15m-15 18h15m-15 18h15",
    "M9 16h43v43H9z M18 24h24m-24 8h18m-18 9h21m-12 18v8h43V27H52m5 10h8m-8 9h8m-8 9h8",
    "M12 14h51v52H12z M21 25h28m-28 9h18m-17 14 8 8 15-16",
    "M7 55v-7l7-5h8l6 5v7z M32 55v-7l7-5h8l6 5v7z M57 55v-7l7-5h8l6 5v7z M13 32a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M38 32a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M63 32a5 5 0 1 0 10 0a5 5 0 1 0-10 0",
    "M10 16v47h62 M16 55l14-7 13-4 13-15 15-12m-11 0h11v11",
    "M10 16v47h62 M17 21l14 12 12 15 15 5 12 4m-5-10 5 10-11 3",
    "M8 31h34v31H8z M18 22h32v30m-18-12h40m-9-8 9 8-9 8",
    "M9 62V40l18-10v11l19-11v11l11-5V20h7l4 42z M16 51h8m9 0h8m9 0h8",
    "M9 19h62v46H9z M9 30h62m-54 8h14v19H17zm22 0h23m-23 8h18"
  ];
  // Each sheet uses the same projection. Reading advances from the top plate down.
  const plates = labels.map((label, i) => {
    const y = 60 + i * 87;
    const accent = i === 2;
    const ink = accent ? "#1b6c80" : "#697d80";
    return '<g transform="translate(0 '+y+')"><path fill="'+(accent ? '#d9e9ed' : '#f6f7f8')+'" stroke="'+ink+'" d="M32 31 156 -29 296 30 171 92Z"/><path fill="#eef2f2" stroke="'+ink+'" d="m32 31 139 61 125-62v5L171 97 32 36Z"/><g transform="matrix(1.34 .57 -1.07 .52 152 -20)" fill="none" stroke="'+ink+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[symbols[i]]+'"/></g><path d="M274 41h18l12-9h11" fill="none" stroke="'+ink+'"/><text x="322" y="36" fill="'+ink+'" font-size="12">'+label+'</text></g>';
  }).join("");
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 463 348" width="100%" role="img" aria-label="'+title+' — '+labels.join(', ')+'" style="display:block;font-family:IBM Plex Mono,Consolas,monospace"><g fill="none" stroke="#cdced1" stroke-width=".75" stroke-dasharray="3 5"><path d="M32 80v196m124-257v210m140-144v194m-125-130v192"/></g>'+plates+'</svg>';
}
window.layerDrawing = layerDrawing;
