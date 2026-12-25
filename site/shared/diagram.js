/* Draws window.DIAGRAMS entries as HTML: window.DIAGRAM_RENDER(d, opts) -> <figure class="dg dg-<type>">.
   No dependencies. Styling is scoped under .dg and themed only through CSS custom properties:
   --dg-font --dg-ink --dg-muted --dg-paper --dg-line --dg-radius
   --dg-human --dg-ai --dg-code --dg-tool --dg-data --dg-check --dg-fail
   Swimlanes and architectures are laid out on a CSS grid; their connectors are routed in an SVG overlay
   measured from the laid-out boxes and recomputed whenever the block changes size. */
(function () {
  "use strict";

  var WORD = { human: "Person", ai: "AI", code: "Code", tool: "Tool", data: "Data", check: "Check", fail: "Exception", output: "Output" };
  var ROLES = ["human", "ai", "code", "tool", "data", "check", "fail", "output", "neutral"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var live = [];
  var seq = 0;

  /* ------------------------------------------------------------------ styles */
  var CSS = [
    ".dg{--_ink:var(--dg-ink,#16181d);--_muted:var(--dg-muted,#454b55);--_paper:var(--dg-paper,#fff);--_line:var(--dg-line,#d3d7dd);--_rad:var(--dg-radius,6px);",
    "--_human:var(--dg-human,#c27a17);--_ai:var(--dg-ai,#7352c7);--_code:var(--dg-code,#2f67c9);--_tool:var(--dg-tool,#14808a);--_data:var(--dg-data,#6a7380);--_check:var(--dg-check,#2f8550);--_fail:var(--dg-fail,#c23b31);",
    "--_wire:color-mix(in srgb,var(--_ink) 66%,var(--_paper));--_c:var(--_data);",
    "font-family:var(--dg-font);color:var(--_ink);margin:0;font-size:15px;line-height:1.45;text-align:left;-webkit-text-size-adjust:100%}",
    ".dg *,.dg *::before,.dg *::after{box-sizing:border-box}",
    ".dg .dg-r-human{--_c:var(--_human)}.dg .dg-r-ai{--_c:var(--_ai)}.dg .dg-r-code{--_c:var(--_code)}.dg .dg-r-tool{--_c:var(--_tool)}",
    ".dg .dg-r-data{--_c:var(--_data)}.dg .dg-r-check{--_c:var(--_check)}.dg .dg-r-fail{--_c:var(--_fail)}.dg .dg-r-output{--_c:var(--_ink)}.dg .dg-r-neutral{--_c:var(--_data)}",
    ".dg [class*='dg-r-']{--_tint:color-mix(in srgb,var(--_c) 12%,var(--_paper));--_soft:color-mix(in srgb,var(--_c) 5%,var(--_paper));--_rule:color-mix(in srgb,var(--_c) 58%,var(--_paper))}",
    /* header */
    ".dg-cap{margin:0 0 20px}.dg-title{margin:0;font-size:1.15em;font-weight:650;line-height:1.3;text-wrap:balance}",
    ".dg-sub{margin:.4em 0 0;color:var(--_muted);font-size:.95em;line-height:1.5;max-width:78ch}",
    ".dg-body{display:flex;flex-direction:column;gap:24px}",
    ".dg-blk{position:relative;min-width:0;container-type:inline-size}",
    ".dg-bt{margin:0 0 12px;font-size:13px;font-weight:700;letter-spacing:.05em;line-height:1.35;color:var(--_ink)}",
    ".dg-bt small{display:block;margin-top:2px;font-size:13px;font-weight:400;letter-spacing:0;color:var(--_muted)}",
    ".dg-mk::before{content:'';display:inline-block;width:9px;height:9px;border-radius:2px;background:var(--_c);margin-right:7px;vertical-align:.02em}",
    ".dg-mk.dg-r-output::before{background:var(--_paper);box-shadow:inset 0 0 0 2px var(--_ink)}",
    ".dg-mk.dg-r-neutral::before{display:none}",
    /* nodes */
    ".dg-node{position:relative;min-width:0;background:var(--_tint);border:1.5px solid var(--_rule);border-radius:var(--_rad);padding:9px 11px 10px;color:var(--_ink);overflow-wrap:break-word;outline:none}",
    ".dg-node.dg-r-neutral{background:var(--_paper);border-color:var(--_line)}",
    ".dg-node.dg-r-output{background:var(--_paper);border:2px solid var(--_ink)}",
    ".dg-node.dg-s-end{border:4.5px double var(--_c);padding:8px 10px 9px}",
    ".dg-node.dg-s-start{background:color-mix(in srgb,var(--_ink) 92%,var(--_paper));border-color:transparent;color:var(--_paper)}",
    ".dg-node.dg-s-start .dg-dt,.dg-node.dg-s-start .dg-meta{color:color-mix(in srgb,var(--_paper) 86%,var(--_ink))}",
    ".dg-node.dg-s-store{border-radius:50% / 10px;padding-top:24px;padding-bottom:12px}",
    ".dg-node.dg-s-store::before{content:'';position:absolute;left:-1.5px;right:-1.5px;top:-1.5px;height:20px;border:inherit;border-radius:50%;background:color-mix(in srgb,var(--_c) 20%,var(--_paper))}",
    ".dg-node.dg-s-store.dg-r-output::before{left:-2px;right:-2px;top:-2px;background:var(--_paper)}",
    ".dg-node.dg-s-text{background:none;border:0;padding:2px 2px}",
    ".dg-node.dg-s-decision{border-radius:2px}",
    ".dg-node.dg-s-decision .dg-lb::before{content:'';flex:none;display:inline-block;width:9px;height:9px;margin:5px 3px 0 2px;transform:rotate(45deg);background:var(--_c)}",
    ".dg-node.dg-dashed{border-style:dashed}",
    ".dg-lb{font-size:14.5px;line-height:1.32;font-weight:600;display:flex;gap:8px;align-items:flex-start}",
    ".dg-lb>span{min-width:0}",
    ".dg-dt{margin-top:4px;font-size:13px;line-height:1.42;color:var(--_muted)}",
    ".dg-dt .dg-bul{display:block;padding-left:.9em;text-indent:-.9em}",
    ".dg-meta{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin:0 0 6px;font-size:13px;line-height:1.25;color:var(--_muted)}",
    ".dg-n{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:0 5px;margin-top:-1px;border-radius:11px;border:1.5px solid var(--_c);background:var(--_paper);color:var(--_ink);font-size:13px;font-weight:700;line-height:1;font-variant-numeric:tabular-nums}",
    ".dg-s-start .dg-n{border-color:var(--_paper)}",
    ".dg-rt{font-weight:600}.dg-rt::before{content:'';display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--_c);margin-right:5px;vertical-align:.04em}",
    ".dg-r-output>.dg-meta .dg-rt::before{background:var(--_paper);box-shadow:inset 0 0 0 2px var(--_ink)}",
    ".dg-tag{overflow-wrap:break-word;font-weight:700;letter-spacing:.02em;color:var(--_ink);background:var(--_paper);border:1px solid var(--_rule);border-radius:4px;padding:1px 6px}",
    ".dg-actor{margin-top:8px;padding-top:6px;border-top:1px solid color-mix(in srgb,var(--_c) 30%,var(--_paper));font-size:13px;color:var(--_muted)}",
    ".dg-node:focus-visible{outline:2px solid var(--_ink);outline-offset:3px}",
    /* layout canvas, frames, lanes */
    ".dg-scroll{overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch}",
    ".dg-canvas{position:relative}",
    ".dg-grid{display:grid;position:relative}",
    ".dg-cell{display:flex;flex-direction:column;justify-content:center;gap:14px;min-width:0;position:relative;z-index:2}",
    ".dg-coarse .dg-cell{justify-content:flex-start}",
    ".dg-cell.is-layer{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);align-items:center}",
    ".dg-sub{display:flex;flex-direction:column;gap:14px;min-width:0}",
    ".dg-cell.is-flat{display:flex}",
    ".dg-frame{border:1.5px solid var(--_rule);background:var(--_soft);border-radius:calc(var(--_rad) + 4px);z-index:0}",
    ".dg-frame.dg-r-neutral{border-color:var(--_line);background:transparent}",
    ".dg-frame.dg-r-output{border:2px solid var(--_ink);background:transparent}",
    ".dg-frame.dg-dashed{border-style:dashed}",
    ".dg-flabel{position:relative;z-index:2;justify-self:start;max-width:100%;padding:12px 14px 10px;font-size:13px;line-height:1.35;min-width:0;outline:none}",
    ".dg-flabel b{font-weight:700;letter-spacing:.05em}.dg-flabel span{display:block;color:var(--_muted);margin-top:1px}",
    ".dg-band{background:var(--_soft);border-top:1px solid var(--_line);z-index:0}",
    ".dg-band.is-last{border-bottom:1px solid var(--_line)}",
    ".dg-llabel{position:relative;z-index:1;display:flex;flex-direction:column;justify-content:center;gap:2px;padding:12px 12px 12px 14px;border-left:3px solid var(--_c);font-size:13px;line-height:1.35;min-width:0}",
    ".dg-llabel b{font-weight:700;letter-spacing:.05em}.dg-llabel span{color:var(--_muted)}",
    ".dg-v .dg-llabel{border-left:0;border-top:3px solid var(--_c);justify-content:flex-start;padding:10px 12px 12px}",
    ".dg-v .dg-band.is-last{border-bottom:0}.dg-v .dg-band{border-top:0;border-left:1px solid var(--_line)}.dg-v .dg-band.is-lastc{border-right:1px solid var(--_line)}",
    ".dg-phase{position:relative;z-index:1;font-size:13px;font-weight:650;line-height:1.35;color:var(--_ink);padding:0 0 7px;margin:0 0 4px;border-bottom:1.5px solid var(--_ink)}",
    ".dg-v .dg-phase{margin:6px 0 0;padding:8px 12px 7px;border-bottom:0;border-top:1.5px solid var(--_ink)}",
    ".dg-lt{display:none;font-weight:700;letter-spacing:.04em;color:var(--_ink)}.dg-s-start .dg-lt{color:var(--_paper)}.dg-lin .dg-lt{display:inline}",
    ".dg-meta-lt{display:none}.dg-lin .dg-meta-lt{display:flex}",
    ".dg-lin .dg-phase{margin:4px 0 0;padding:8px 0 7px;border-bottom:0;border-top:1.5px solid var(--_ink)}",
    ".dg-anote{font-size:13px;line-height:1.4;color:var(--_muted);border-left:2px solid var(--_line);padding:1px 0 1px 9px}",
    ".dg-hint{display:none;margin:0 0 8px;font-size:13px;color:var(--_muted)}",
    ".dg-is-scroll>.dg-hint{display:block}",
    ".dg-wire{position:absolute;left:0;top:0;pointer-events:none;z-index:1}",
    ".dg-plates{position:absolute;inset:0;z-index:4;pointer-events:none}",
    ".dg-wire svg{position:absolute;left:0;top:0;overflow:visible}",
    ".dg-e path{fill:none;stroke:var(--_wire);stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}",
    ".dg-e .dg-hd{fill:var(--_wire);stroke:none}",
    ".dg-e-dashed path:not(.dg-hd){stroke-dasharray:5 4;stroke-linecap:butt}",
    ".dg-e-fail path:not(.dg-hd){stroke:var(--_fail);stroke-dasharray:5 4;stroke-linecap:butt}.dg-e-fail .dg-hd{fill:var(--_fail)}",
    ".dg-elb{position:absolute;z-index:3;max-width:190px;padding:1px 6px 2px;background:var(--_paper);border:1px solid var(--_line);border-radius:4px;font-size:13px;line-height:1.3;color:var(--_ink);text-align:center;overflow-wrap:break-word}",
    ".dg-elb small{display:block;font-size:13px;color:var(--_muted)}",
    ".dg-elb.dg-e-fail{border-color:var(--_fail)}",
    ".dg-wire .dg-elb{pointer-events:none}",
    ".dg-hi .dg-node:not(.is-hi),.dg-hi .dg-anote{opacity:.3}",
    ".dg-hi .dg-e:not(.is-hi),.dg-hi .dg-elb:not(.is-hi){opacity:.16}",
    ".dg-e.is-hi path:not(.dg-hd){stroke:var(--_ink)}.dg-e.is-hi .dg-hd{fill:var(--_ink)}.dg-e-fail.is-hi path:not(.dg-hd){stroke:var(--_fail)}.dg-e-fail.is-hi .dg-hd{fill:var(--_fail)}",
    ".dg-sr{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}",
    /* compare */
    ".dg-cmp{display:grid;grid-template-columns:minmax(0,1fr) 44px minmax(0,1fr);row-gap:10px;align-items:stretch}",
    ".dg-cmp-h{font-size:13px;font-weight:700;letter-spacing:.05em;padding:0 0 2px}",
    ".dg-item{background:var(--_tint);border:1.5px solid var(--_rule);border-radius:var(--_rad);padding:9px 12px;font-size:14.5px;line-height:1.4;min-width:0;overflow-wrap:break-word}",
    ".dg-item .dg-k{display:none;font-size:13px;font-weight:700;letter-spacing:.05em;margin-bottom:2px}",
    ".dg-to{display:flex;align-items:center;justify-content:center;color:var(--_wire)}",
    ".dg-to svg{width:26px;height:12px;overflow:visible}",
    ".dg-cmp-l{display:flex;flex-direction:column;gap:10px}",
    "@container (max-width:540px){.dg-cmp{grid-template-columns:minmax(0,1fr);row-gap:0}.dg-cmp-h,.dg-cmp-sp{display:none}.dg-item .dg-k{display:block}",
    ".dg-to{height:26px}.dg-to svg{transform:rotate(90deg)}.dg-cmp .dg-after{margin-bottom:14px}}",
    /* steps */
    ".dg-framed{border:1.5px solid var(--_rule);background:var(--_soft);border-radius:calc(var(--_rad) + 4px);padding:14px 16px 16px}",
    ".dg-seq{list-style:none;margin:0;padding:0;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);column-gap:34px;row-gap:26px}",
    ".dg-seq>li{position:relative;display:flex;min-width:0}.dg-seq>li>.dg-node{flex:1}",
    ".dg-arr{position:absolute;left:100%;top:50%;width:34px;height:12px;margin-top:-6px;color:var(--_wire);display:flex;align-items:center;justify-content:center}",
    ".dg-arr svg{width:24px;height:12px;overflow:visible}",
    ".dg-seq.is-v{grid-auto-flow:row;grid-auto-columns:auto}",
    ".dg-seq.is-wrap{grid-auto-flow:row}.dg-seq.is-wrap>li.is-eol>.dg-arr{display:none}",
    ".dg-seq.is-v .dg-arr{left:50%;top:100%;margin:0 0 0 -17px;height:26px}.dg-seq.is-v .dg-arr svg{transform:rotate(90deg)}",
    ".dg .dg-snote{margin:14px 0 0}",
    /* tiles */
    ".dg-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:12px}",
    ".dg-tile{border:1.5px solid var(--_rule);background:var(--_tint);border-radius:var(--_rad);padding:12px 14px 13px;min-width:0}",
    ".dg-tile.dg-r-output,.dg-tile.dg-r-neutral{background:var(--_paper)}.dg-tile.dg-r-output{border-color:var(--_ink)}",
    ".dg-tile .dg-v1{font-size:16px;font-weight:650;line-height:1.3;color:var(--_ink)}.dg-tile .dg-l1{margin-top:2px;font-size:15px;line-height:1.4;color:var(--_ink)}",
    /* columns */
    ".dg-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:14px}",
    ".dg-col{border:1.5px solid var(--_rule);background:var(--_soft);border-radius:calc(var(--_rad) + 2px);padding:13px 15px 14px;min-width:0}",
    ".dg-col.dg-r-output{border:2px solid var(--_ink);background:var(--_paper)}",
    ".dg-col h4{margin:0;font-size:14.5px;line-height:1.35;font-weight:650}",
    ".dg-col .dg-cn{margin:3px 0 0;font-size:13px;color:var(--_muted)}.dg-col .dg-tag{display:inline-block;margin-top:6px}",
    ".dg-col ul{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.4}",
    ".dg-col li{padding-left:14px;position:relative}.dg-col li::before{content:'';position:absolute;left:0;top:.55em;width:6px;height:6px;border-radius:50%;background:var(--_c)}",
    ".dg-col.dg-r-output li::before{background:var(--_ink)}",
    ".dg a{color:inherit;text-decoration:underline;text-decoration-color:color-mix(in srgb,var(--_ink) 35%,transparent);text-underline-offset:2px}",
    ".dg a:hover{text-decoration-color:currentColor}.dg a:focus-visible{outline:2px solid var(--_ink);outline-offset:2px;border-radius:2px}",
    ".dg-ref{font-variant-numeric:tabular-nums;font-weight:650;margin-right:.35em}",
    /* notes, legend */
    ".dg-note{margin:0;font-size:14px;line-height:1.5;color:var(--_ink);max-width:90ch}",
    ".dg-note.dg-r-neutral{font-size:13px;color:var(--_muted)}",
    ".dg-note.dg-call{padding:9px 14px;border-left:3px solid var(--_c);background:var(--_tint);border-radius:0 var(--_rad) var(--_rad) 0;max-width:none}",
    ".dg-note.dg-call.dg-r-output{background:var(--_paper);border:2px solid var(--_ink);border-radius:var(--_rad)}",
    ".dg-legend{display:flex;flex-wrap:wrap;gap:6px 20px;margin:0;padding:0;list-style:none;font-size:13px;line-height:1.4;color:var(--_ink)}",
    ".dg-legend li{display:flex;align-items:center;gap:7px}",
    ".dg-sw{flex:none;width:15px;height:15px;border-radius:4px;background:var(--_tint);border:1.5px solid var(--_rule)}",
    ".dg-sw.dg-r-output{background:var(--_paper);border:2px solid var(--_ink)}.dg-sw.dg-r-neutral{background:var(--_paper);border:1.5px dashed var(--_data)}",
    /* matrix */
    ".dg-mx{width:100%;border-collapse:separate;border-spacing:3px;font-size:13.5px;line-height:1.4;margin:0 -3px}",
    ".dg-mx th,.dg-mx td{text-align:left;vertical-align:top;padding:7px 9px;border-radius:4px}",
    ".dg-mx thead th{font-size:13px;font-weight:650;border-bottom:1.5px solid var(--_ink);border-radius:0;vertical-align:bottom}",
    ".dg-mx tbody th{font-weight:650;background:color-mix(in srgb,var(--_line) 35%,var(--_paper))}.dg-mx tbody th small{display:block;font-weight:400;font-size:13px;color:var(--_muted)}",
    ".dg-mx tbody th.dg-r-fail{background:var(--_tint)}",
    ".dg-mx td{background:var(--_tint)}.dg-mx td.dg-r-neutral{background:var(--_paper);box-shadow:inset 0 0 0 1px var(--_line)}.dg-mx td.dg-empty{background:transparent;box-shadow:none}",
    ".dg-mx .dg-rt{display:block;margin-bottom:1px;font-size:13px;color:var(--_muted)}",
    ".dg-mx td::before{display:none}",
    "@container (max-width:720px){.dg-mx,.dg-mx tbody,.dg-mx tr,.dg-mx th,.dg-mx td{display:block}.dg-mx{margin:0}.dg-mx thead{display:none}",
    ".dg-mx tr{margin:0 0 14px}.dg-mx tbody th{border-radius:4px 4px 0 0}.dg-mx td{margin-top:3px}.dg-mx td.dg-empty{display:none}",
    ".dg-mx td::before{display:block;content:attr(data-col);font-size:13px;font-weight:650;color:var(--_ink)}}",
    /* timeline */
    ".dg-tl{display:grid;grid-template-columns:minmax(12rem,15rem) minmax(0,1fr);column-gap:18px;position:relative}",
    ".dg-tl-plotbg{grid-column:2;position:relative;z-index:0;pointer-events:none}",
    ".dg-tl-tick{position:absolute;top:0;bottom:0;width:0;border-left:1px solid var(--_line)}",
    ".dg-tl-tl{position:absolute;top:2px;transform:translateX(-50%);font-size:13px;color:var(--_muted);white-space:nowrap}",
    ".dg-tl-axis{grid-column:1/-1;height:28px}",
    ".dg-tl-g{grid-column:1/-1;padding:16px 0 6px;font-size:13px;font-weight:700;letter-spacing:.05em;border-bottom:1px solid var(--_line)}",
    ".dg-tl-lb{grid-column:1;padding:5px 0;font-size:14px;line-height:1.35;min-width:0;position:relative;z-index:1}",
    ".dg-tl-row{display:contents}",
    ".dg-tl-pl{grid-column:2;position:relative;z-index:1;min-height:28px}",
    ".dg-tl-dot{position:absolute;top:50%;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;background:var(--_c);border:2px solid var(--_paper);box-shadow:0 0 0 1.5px var(--_c)}",
    ".dg-tl-dot.dg-r-neutral{background:var(--_paper);box-shadow:none;border:1.5px dashed var(--_data)}",
    ".dg-tl-dl{position:absolute;top:50%;transform:translateY(-50%);font-size:13px;color:var(--_ink);white-space:nowrap;padding:0 9px}",
    ".dg-tl-date{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
    ".dg-tl-mk{position:absolute;top:0;bottom:0;width:0;border-left:1.5px dashed var(--_c);z-index:0}",
    ".dg-tl-mkl{position:absolute;top:30px;font-size:13px;font-weight:650;color:var(--_ink);background:var(--_paper);padding:1px 6px;border:1px solid var(--_rule);border-radius:4px;white-space:nowrap}",
    ".dg-tl-foot{grid-column:1/-1;margin-top:14px}",
    ".dg-tl-note{font-size:13.5px;line-height:1.45;border-left:3px solid var(--_c);background:var(--_tint);padding:8px 12px;border-radius:0 var(--_rad) var(--_rad) 0}",
    ".dg-tl-note b{font-weight:650}",
    "@container (max-width:620px){.dg-tl{grid-template-columns:minmax(0,1fr)}.dg-tl-plotbg,.dg-tl-pl,.dg-tl-axis,.dg-tl-mkl{display:none}",
    ".dg-tl-lb{display:grid;grid-template-columns:5.2rem minmax(0,1fr);gap:10px;padding:6px 0;border-bottom:1px solid color-mix(in srgb,var(--_line) 60%,var(--_paper))}",
    ".dg-tl-date{position:static!important;width:auto;height:auto;overflow:visible;clip:auto;white-space:normal;font-size:13px;color:var(--_muted);font-variant-numeric:tabular-nums}",
    ".dg-tl-date::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--_c);margin-right:6px}",
    ".dg-tl-date.dg-r-neutral::before{background:var(--_paper);border:1.5px dashed var(--_data)}}"
  ].join("\n");

  function injectCSS() {
    if (document.getElementById("dg-css")) return;
    var s = document.createElement("style");
    s.id = "dg-css";
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  /* ------------------------------------------------------------------ helpers */
  function el(tag, cls, kids, attrs) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (kids != null) [].concat(kids).forEach(function (c) {
      if (c == null || c === false) return;
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }
  function role(r) { return ROLES.indexOf(r) >= 0 ? r : "neutral"; }
  function lines(s) { return String(s == null ? "" : s).replace(/\\n/g, "\n").split("\n"); }
  function addText(node, s) {
    lines(s).forEach(function (ln, i) { if (i) node.appendChild(el("br")); node.appendChild(document.createTextNode(ln)); });
    return node;
  }
  function pick(o, key, ctx) {
    if (!o) return "";
    var pk = "public" + key.charAt(0).toUpperCase() + key.slice(1);
    if (ctx.pub && o[pk] != null && o[pk] !== "") return o[pk];
    return o[key] == null ? "" : o[key];
  }
  function detailEl(s) {
    var d = el("div", "dg-dt");
    lines(s).forEach(function (ln, i) {
      var parts = ln.indexOf("•") >= 0 ? ln.split(/\s*•\s*/) : null;
      if (parts && parts.filter(Boolean).length > 1) {
        if (parts[0]) { if (i) d.appendChild(el("br")); d.appendChild(document.createTextNode(parts[0])); }
        parts.slice(1).forEach(function (p) { if (p) d.appendChild(el("span", "dg-bul", "• " + p)); });
      } else {
        if (i && d.lastChild && !(d.lastChild.className === "dg-bul")) d.appendChild(el("br"));
        d.appendChild(document.createTextNode(ln));
      }
    });
    return d;
  }
  function roleWord(r, ctx) {
    var w = ctx.legend[r];
    return w && w.length <= 14 ? w : WORD[r];
  }
  function arrowSvg() {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 12");
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<path d="M1 6H17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M23 6L15.5 2V10Z" fill="currentColor"/>';
    return s;
  }
  function blockTitle(text, r, sub) {
    var h = el("p", "dg-bt" + (r && r !== "neutral" ? " dg-mk dg-r-" + r : ""));
    addText(h, text);
    if (sub) h.appendChild(addText(el("small"), sub));
    return h;
  }

  /* One box: number, role word and tags, label, detail. crole is the role of what contains it. */
  function nodeEl(n, ctx, crole, extra) {
    var r = role(n.role), shape = n.shape || "box";
    var e = el("div", "dg-node dg-r-" + r + " dg-s-" + shape + (n.style === "dashed" ? " dg-dashed" : "") + (extra ? " " + extra : ""));
    var meta = [], tags = [n.tag, n.badge].filter(function (t) { return t; });
    if (!tags.length && r !== crole && WORD[r] && shape !== "text" && shape !== "start") meta.push(el("span", "dg-rt", roleWord(r, ctx)));
    tags.forEach(function (t) { meta.push(el("span", "dg-tag", String(t))); });
    if (meta.length) e.appendChild(el("div", "dg-meta", meta));
    var lb = el("div", "dg-lb");
    if (n.n != null && n.n !== "") lb.appendChild(el("span", "dg-n", String(n.n)));
    lb.appendChild(addText(el("span"), pick(n, "label", ctx)));
    e.appendChild(lb);
    var dt = pick(n, "detail", ctx);
    if (dt) e.appendChild(detailEl(dt));
    if (n.actor) e.appendChild(addText(el("div", "dg-actor"), n.actor));
    return e;
  }

  /* ------------------------------------------------------------------ simple blocks */
  function noteEl(b, ctx) {
    var r = role(b.role);
    var p = el("p", "dg-note dg-r-" + r + (r !== "neutral" ? " dg-call" : ""));
    return addText(p, pick(b, "text", ctx));
  }

  function legendEl(b) {
    var ul = el("ul", "dg-legend", null, { "aria-label": "Legend" });
    (b.items || []).forEach(function (it) {
      ul.appendChild(el("li", null, [el("span", "dg-sw dg-r-" + role(it.role), null, { "aria-hidden": "true" }), addText(el("span"), it.label)]));
    });
    return ul;
  }

  function compareEl(b, ctx) {
    var wrap = el("div", "dg-blk dg-compare");
    var bf = b.before || { items: [] }, af = b.after || { items: [] };
    var grid = el("div", "dg-cmp");
    var bt = pick(bf, "title", ctx) || "Before", at = pick(af, "title", ctx) || "After";
    grid.appendChild(addText(el("div", "dg-cmp-h dg-mk dg-r-" + role((bf.items[0] || {}).role || "fail")), bt));
    grid.appendChild(el("div", "dg-cmp-sp", null, { "aria-hidden": "true" }));
    grid.appendChild(addText(el("div", "dg-cmp-h dg-mk dg-r-" + role((af.items[0] || {}).role || "check")), at));
    function item(it, k, cls) {
      var d = el("div", "dg-item dg-r-" + role(it.role) + " " + cls);
      d.appendChild(addText(el("div", "dg-k"), k));
      d.appendChild(addText(el("div"), pick(it, "text", ctx)));
      return d;
    }
    if (b.paired) {
      var n = Math.max(bf.items.length, af.items.length);
      for (var i = 0; i < n; i++) {
        grid.appendChild(bf.items[i] ? item(bf.items[i], bt, "dg-before") : el("div", "dg-cmp-sp"));
        grid.appendChild(el("div", "dg-to", arrowSvg(), { "aria-hidden": "true" }));
        grid.appendChild(af.items[i] ? item(af.items[i], at, "dg-after") : el("div", "dg-cmp-sp"));
      }
    } else {
      var l = el("div", "dg-cmp-l"), r = el("div", "dg-cmp-l");
      bf.items.forEach(function (it) { l.appendChild(item(it, bt, "dg-before")); });
      af.items.forEach(function (it) { r.appendChild(item(it, at, "dg-after")); });
      grid.appendChild(l); grid.appendChild(el("div", "dg-to", arrowSvg(), { "aria-hidden": "true" })); grid.appendChild(r);
    }
    wrap.appendChild(grid);
    return wrap;
  }

  function stepsEl(b, ctx) {
    var r = b.role ? role(b.role) : null;
    var wrap = el("div", "dg-blk dg-stepsb" + (r && r !== "neutral" ? " dg-framed dg-r-" + r : ""));
    var title = pick(b, "title", ctx), sub = b.note && !b.noteRole ? pick(b, "note", ctx) : "";
    if (title || sub) wrap.appendChild(blockTitle(title, r, sub));
    var steps = b.steps || [], roles = {};
    steps.forEach(function (s) { roles[role(s.role)] = 1; });
    var mixed = Object.keys(roles).length > 1;
    var ol = el("ol", "dg-seq");
    steps.forEach(function (s, i) {
      var li = el("li", null, nodeEl(s, ctx, mixed ? null : role(s.role)));
      if (i < steps.length - 1) li.appendChild(el("span", "dg-arr", arrowSvg(), { "aria-hidden": "true" }));
      ol.appendChild(li);
    });
    wrap.appendChild(ol);
    if (b.note && b.noteRole) wrap.appendChild(noteEl({ text: b.note, role: b.noteRole }, ctx)).classList.add("dg-snote");
    ctx.resizers.push({ el: wrap, fit: function (w) {
      var inner = w - (r && r !== "neutral" ? 34 : 0), n = steps.length;
      var per = Math.max(1, Math.floor((inner + 34) / (150 + 34)));
      var k = per >= n ? n : per < 2 ? 1 : Math.ceil(n / Math.ceil(n / per));
      ol.classList.toggle("is-v", k === 1);
      ol.classList.toggle("is-wrap", k > 1 && k < n);
      ol.style.gridTemplateColumns = k > 1 && k < n ? "repeat(" + k + ",minmax(0,1fr))" : "";
      [].forEach.call(ol.children, function (li, i) { li.classList.toggle("is-eol", k > 1 && k < n && (i + 1) % k === 0); });
    } });
    return wrap;
  }

  function tilesEl(b, ctx) {
    var wrap = el("div", "dg-blk dg-tilesb");
    var title = pick(b, "title", ctx);
    if (title) wrap.appendChild(blockTitle(title));
    var g = el("div", "dg-tiles");
    (b.tiles || []).forEach(function (t) {
      g.appendChild(el("div", "dg-tile dg-r-" + role(t.role), [addText(el("div", "dg-v1"), pick(t, "value", ctx)), addText(el("div", "dg-l1"), pick(t, "label", ctx))]));
    });
    wrap.appendChild(g);
    return wrap;
  }

  function columnsEl(b, ctx) {
    var wrap = el("div", "dg-blk dg-colsb");
    if (b.title) wrap.appendChild(blockTitle(pick(b, "title", ctx)));
    var g = el("div", "dg-cols");
    (b.columns || []).forEach(function (c) {
      var col = el("section", "dg-col dg-r-" + role(c.role));
      col.appendChild(addText(el("h4", "dg-mk dg-r-" + role(c.role)), pick(c, "label", ctx)));
      var note = pick(c, "note", ctx);
      if (note) {
        if (note === note.toUpperCase() && note.length < 24) col.appendChild(el("span", "dg-tag", note));
        else col.appendChild(addText(el("p", "dg-cn"), note));
      }
      var ul = el("ul");
      (c.items || []).forEach(function (it) {
        var lab = pick(it, "label", ctx);
        if (it.ref) ul.appendChild(el("li", null, el("a", null, [el("span", "dg-ref", it.ref), addText(el("span"), lab)], { href: "#/" + it.ref })));
        else ul.appendChild(el("li", null, addText(el("span"), lab)));
      });
      col.appendChild(ul);
      g.appendChild(col);
    });
    wrap.appendChild(g);
    return wrap;
  }

  function statesEl(b, ctx) {
    return stepsEl({ kind: "steps", title: b.title, steps: b.states || [] }, ctx);
  }

  function matrixEl(b, ctx) {
    var wrap = el("div", "dg-blk dg-mxb");
    var title = pick(b, "title", ctx);
    if (title) wrap.appendChild(blockTitle(title, null, pick(b, "subtitle", ctx)));
    var t = el("table", "dg-mx");
    var hr = el("tr", null, el("td", "dg-empty"));
    (b.cols || []).forEach(function (c) { hr.appendChild(addText(el("th", null, null, { scope: "col" }), c)); });
    t.appendChild(el("thead", null, hr));
    var tb = el("tbody");
    (b.rows || []).forEach(function (r) {
      var tr = el("tr");
      var th = el("th", "dg-r-" + role(r.role), null, { scope: "row" });
      addText(th, pick(r, "label", ctx));
      var dt = pick(r, "detail", ctx);
      if (dt) th.appendChild(addText(el("small"), dt));
      tr.appendChild(th);
      (r.cells || []).forEach(function (c, i) {
        var cr = r.cellRoles ? r.cellRoles[i] : null;
        var empty = (c == null || c === "") && !cr;
        var td = el("td", empty ? "dg-empty" : "dg-r-" + role(cr), null, { "data-col": (b.cols || [])[i] || "" });
        if (!empty && cr && WORD[cr]) td.appendChild(el("span", "dg-rt", roleWord(cr, ctx)));
        if (c) addText(td, c);
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    wrap.appendChild(t);
    return wrap;
  }

  function timelineEl(b, ctx) {
    var wrap = el("div", "dg-blk dg-tlb");
    var t0 = Date.parse(b.start), t1 = Date.parse(b.end), span = t1 - t0 || 1;
    function pct(d) { return Math.max(0, Math.min(100, (Date.parse(d) - t0) / span * 100)); }
    var g = el("div", "dg-tl");
    var bg = el("div", "dg-tl-plotbg", null, { "aria-hidden": "true" });
    var s = new Date(t0), m = new Date(Date.UTC(s.getUTCFullYear(), s.getUTCMonth() + 1, 1));
    while (m.getTime() <= t1) {
      var x = pct(m.toISOString().slice(0, 10));
      bg.appendChild(el("span", "dg-tl-tick", null, { style: "left:" + x + "%" }));
      bg.appendChild(el("span", "dg-tl-tl", MONTHS[m.getUTCMonth()], { style: "left:" + x + "%" }));
      m = new Date(Date.UTC(m.getUTCFullYear(), m.getUTCMonth() + 1, 1));
    }
    (b.markers || []).forEach(function (mk) {
      var x = pct(mk.date), r = role(mk.role || "neutral");
      bg.appendChild(el("span", "dg-tl-mk dg-r-" + r, null, { style: "left:" + x + "%" }));
      var lab = el("span", "dg-tl-mkl dg-r-" + r, pick(mk, "label", ctx), { style: x > 60 ? "right:" + (100 - x) + "%;margin-right:-1px" : "left:" + x + "%" });
      bg.appendChild(lab);
    });
    g.appendChild(el("div", "dg-tl-axis", null, { "aria-hidden": "true" }));
    var rowN = 1, groups = [], byG = {};
    (b.rows || []).forEach(function (r) { var k = r.group || ""; if (!byG[k]) { byG[k] = []; groups.push(k); } byG[k].push(r); });
    groups.forEach(function (k) {
      if (k) g.appendChild(addText(el("div", "dg-tl-g"), k));
      byG[k].forEach(function (r) {
        var rr = role(r.role), x = pct(r.date);
        var lb = el(r.ref ? "a" : "div", "dg-tl-lb dg-r-" + rr, null, r.ref ? { href: "#/" + r.ref } : null);
        lb.appendChild(el("span", "dg-tl-date dg-r-" + rr, pick(r, "dateLabel", ctx) || r.date));
        var nm = el("span");
        if (r.ref) nm.appendChild(el("span", "dg-ref", r.ref));
        addText(nm, pick(r, "label", ctx));
        lb.appendChild(nm);
        var pl = el("div", "dg-tl-pl", null, { "aria-hidden": "true" });
        pl.appendChild(el("span", "dg-tl-dot dg-r-" + rr, null, { style: "left:" + x + "%" }));
        pl.appendChild(el("span", "dg-tl-dl", pick(r, "dateLabel", ctx), { style: x > 82 ? "right:" + (100 - x) + "%" : "left:" + x + "%" }));
        g.appendChild(lb); g.appendChild(pl);
        rowN++;
      });
    });
    bg.style.gridRow = "1 / span " + (1 + groups.filter(Boolean).length + (b.rows || []).length);
    g.insertBefore(bg, g.firstChild);
    (b.markers || []).forEach(function (mk) {
      var note = pick(mk, "note", ctx);
      var f = el("div", "dg-tl-foot");
      var n = el("p", "dg-tl-note dg-r-" + role(mk.role || "neutral"));
      n.appendChild(el("b", null, pick(mk, "label", ctx)));
      if (note) { n.appendChild(document.createTextNode(": ")); addText(n, note); }
      f.appendChild(n);
      g.appendChild(f);
    });
    wrap.appendChild(g);
    return wrap;
  }

  /* ------------------------------------------------------------------ routing */
  var DIR = { r: [1, 0], l: [-1, 0], b: [0, 1], t: [0, -1] };
  var OPP = { r: "l", l: "r", t: "b", b: "t" };
  function rectOf(node, o) {
    var r = node.getBoundingClientRect();
    return { l: r.left - o.left, t: r.top - o.top, r: r.right - o.left, b: r.bottom - o.top };
  }
  function inflate(R, d) { return { l: R.l - d, t: R.t - d, r: R.r + d, b: R.b + d }; }
  function port(R, s, f) {
    if (f == null) f = 0.5;
    if (s === "r") return [R.r, R.t + (R.b - R.t) * f];
    if (s === "l") return [R.l, R.t + (R.b - R.t) * f];
    if (s === "b") return [R.l + (R.r - R.l) * f, R.b];
    return [R.l + (R.r - R.l) * f, R.t];
  }
  function segHits(a, b, R) {
    if (Math.abs(a[1] - b[1]) < 0.5) {
      var y = a[1], x1 = Math.min(a[0], b[0]), x2 = Math.max(a[0], b[0]);
      return y > R.t && y < R.b && x2 > R.l && x1 < R.r;
    }
    var x = a[0], y1 = Math.min(a[1], b[1]), y2 = Math.max(a[1], b[1]);
    return x > R.l && x < R.r && y2 > R.t && y1 < R.b;
  }
  function segLen(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); }
  function horiz(a, b) { return Math.abs(a[1] - b[1]) < 0.5; }

  function candidates(A, B, pf, ch) {
    var out = [], S = 14, sides = ["r", "l", "b", "t"];
    function add(pts, sa, sb) { out.push({ pts: pts, sa: sa, sb: sb }); }
    sides.forEach(function (sa) {
      sides.forEach(function (sb) {
        var p = port(A, sa, pf(0, sa)), q = port(B, sb, pf(1, sb)), da = DIR[sa], db = DIR[sb];
        var ha = da[1] === 0, hb = db[1] === 0, xs, ys;
        if (ha && hb) {
          if (sb === OPP[sa]) {
            var sg = da[0];
            if ((q[0] - p[0]) * sg < 2 * S) return;
            if (Math.abs(p[1] - q[1]) < 1) { add([p, q], sa, sb); return; }
            xs = [(p[0] + q[0]) / 2, p[0] + sg * 1.6 * S, q[0] - sg * 1.6 * S].concat(ch.x);
            xs.forEach(function (x) { if ((x - p[0]) * sg >= S * 0.8 && (q[0] - x) * sg >= S * 0.8) add([p, [x, p[1]], [x, q[1]], q], sa, sb); });
          } else if (sa === sb) {
            var base = sa === "r" ? Math.max(p[0], q[0]) : Math.min(p[0], q[0]), sg2 = da[0];
            xs = [base + sg2 * 1.6 * S].concat(ch.x.filter(function (x) { return (x - base) * sg2 >= S; }));
            xs.forEach(function (x) { add([p, [x, p[1]], [x, q[1]], q], sa, sb); });
          }
        } else if (!ha && !hb) {
          if (sb === OPP[sa]) {
            var sv = da[1];
            if ((q[1] - p[1]) * sv < 2 * S) return;
            if (Math.abs(p[0] - q[0]) < 1) { add([p, q], sa, sb); return; }
            ys = [(p[1] + q[1]) / 2, p[1] + sv * 1.6 * S, q[1] - sv * 1.6 * S].concat(ch.y);
            ys.forEach(function (y) { if ((y - p[1]) * sv >= S * 0.8 && (q[1] - y) * sv >= S * 0.8) add([p, [p[0], y], [q[0], y], q], sa, sb); });
          } else if (sa === sb) {
            var bs = sa === "b" ? Math.max(p[1], q[1]) : Math.min(p[1], q[1]), sv2 = da[1];
            ys = [bs + sv2 * 1.6 * S].concat(ch.y.filter(function (y) { return (y - bs) * sv2 >= S; }));
            ys.forEach(function (y) { add([p, [p[0], y], [q[0], y], q], sa, sb); });
          }
        } else if (ha && !hb) {
          var c = [q[0], p[1]];
          if ((c[0] - p[0]) * da[0] >= S && (q[1] - c[1]) * (-db[1]) >= S) add([p, c, q], sa, sb);
        } else {
          var c2 = [p[0], q[1]];
          if ((c2[1] - p[1]) * da[1] >= S && (q[0] - c2[0]) * (-db[0]) >= S) add([p, c2, q], sa, sb);
        }
      });
    });
    var ot = Math.max(A.t, B.t), ob = Math.min(A.b, B.b);
    function ys(sa, sb) {
      var v = [], fa = pf(0, sa), fb = pf(1, sb);
      if (fa !== 0.5) v.push(port(A, sa, fa)[1]); else if (fb !== 0.5) v.push(port(B, sb, fb)[1]); else v.push((ot + ob) / 2);
      return v.filter(function (y) { return y >= ot + 7 && y <= ob - 7; });
    }
    function xs2(sa, sb) {
      var v = [], fa = pf(0, sa), fb = pf(1, sb);
      if (fa !== 0.5) v.push(port(A, sa, fa)[0]); else if (fb !== 0.5) v.push(port(B, sb, fb)[0]); else v.push((ol + or) / 2);
      return v.filter(function (x) { return x >= ol + 7 && x <= or - 7; });
    }
    if (ob - ot >= 14) {
      if (B.l - A.r >= 18) ys("r", "l").forEach(function (y) { add([[A.r, y], [B.l, y]], "r", "l"); });
      if (A.l - B.r >= 18) ys("l", "r").forEach(function (y) { add([[A.l, y], [B.r, y]], "l", "r"); });
    }
    var ol = Math.max(A.l, B.l), or = Math.min(A.r, B.r);
    if (or - ol >= 14) {
      if (B.t - A.b >= 18) xs2("b", "t").forEach(function (x) { add([[x, A.b], [x, B.t]], "b", "t"); });
      if (A.t - B.b >= 18) xs2("t", "b").forEach(function (x) { add([[x, A.t], [x, B.b]], "t", "b"); });
    }
    return out;
  }

  function scoreRoute(c, e, A, B, obst, placed, lbl) {
    var pts = c.pts, s = 0, i, j, k;
    for (i = 0; i < pts.length - 1; i++) s += segLen(pts[i], pts[i + 1]);
    s += (pts.length - 2) * 26;
    if (segLen(pts[pts.length - 2], pts[pts.length - 1]) < 12) s += 400;
    var Ai = inflate(A, -2), Bi = inflate(B, -2);
    for (i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1];
      if (segHits(a, b, Ai) || segHits(a, b, Bi)) s += 6000;
      for (k = 0; k < obst.length; k++) if (obst[k].id !== e.from && obst[k].id !== e.to && segHits(a, b, obst[k].r)) s += obst[k].w;
      for (j = 0; j < placed.length; j++) {
        var P = placed[j], friend = (P.e.from === e.from || P.e.to === e.to) && (P.e.style || "solid") === (e.style || "solid");
        for (k = 0; k < P.pts.length - 1; k++) {
          var c1 = P.pts[k], c2 = P.pts[k + 1], h1 = horiz(a, b), h2 = horiz(c1, c2);
          if (h1 === h2) {
            var same = h1 ? Math.abs(a[1] - c1[1]) < 4 : Math.abs(a[0] - c1[0]) < 4;
            if (!same) continue;
            var lo = h1 ? Math.max(Math.min(a[0], b[0]), Math.min(c1[0], c2[0])) : Math.max(Math.min(a[1], b[1]), Math.min(c1[1], c2[1]));
            var hi = h1 ? Math.min(Math.max(a[0], b[0]), Math.max(c1[0], c2[0])) : Math.min(Math.max(a[1], b[1]), Math.max(c1[1], c2[1]));
            if (hi - lo > 3) s += friend ? -30 : 900;
          } else {
            var H = h1 ? [a, b] : [c1, c2], V = h1 ? [c1, c2] : [a, b];
            var hx1 = Math.min(H[0][0], H[1][0]), hx2 = Math.max(H[0][0], H[1][0]), vy1 = Math.min(V[0][1], V[1][1]), vy2 = Math.max(V[0][1], V[1][1]);
            if (V[0][0] > hx1 + 1 && V[0][0] < hx2 - 1 && H[0][1] > vy1 + 1 && H[0][1] < vy2 - 1) s += friend ? 10 : 70;
          }
        }
      }
    }
    var tip = pts[pts.length - 1];
    for (j = 0; j < placed.length; j++) {
      var T = placed[j].pts[placed[j].pts.length - 1];
      if (placed[j].e.to !== e.to && Math.abs(T[0] - tip[0]) + Math.abs(T[1] - tip[1]) < 26) s += 500;
    }
    if (lbl) {
      var ok = false;
      for (i = 0; i < pts.length - 1; i++) {
        var L = segLen(pts[i], pts[i + 1]);
        if (horiz(pts[i], pts[i + 1]) ? L >= lbl.w + 22 : L >= lbl.h + 18) ok = true;
      }
      if (!ok) s += 220;
    }
    return s;
  }

  function pathD(pts, back0, back1) {
    var p = pts.map(function (x) { return [x[0], x[1]]; }), n = p.length;
    function pull(i, j, d) {
      var dx = p[j][0] - p[i][0], dy = p[j][1] - p[i][1], L = Math.abs(dx) + Math.abs(dy) || 1;
      p[i] = [p[i][0] + dx / L * d, p[i][1] + dy / L * d];
    }
    if (back1) pull(n - 1, n - 2, back1);
    if (back0) pull(0, 1, back0);
    var d = "M" + p[0][0].toFixed(1) + " " + p[0][1].toFixed(1);
    for (var i = 1; i < n - 1; i++) {
      var a = p[i - 1], c = p[i], b = p[i + 1];
      var l0 = segLen(a, c), l1 = segLen(c, b), r = Math.min(9, l0 / 2, l1 / 2);
      var ux = (c[0] - a[0]) / (l0 || 1), uy = (c[1] - a[1]) / (l0 || 1), vx = (b[0] - c[0]) / (l1 || 1), vy = (b[1] - c[1]) / (l1 || 1);
      d += " L" + (c[0] - ux * r).toFixed(1) + " " + (c[1] - uy * r).toFixed(1) + " Q" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " " + (c[0] + vx * r).toFixed(1) + " " + (c[1] + vy * r).toFixed(1);
    }
    return d + " L" + p[n - 1][0].toFixed(1) + " " + p[n - 1][1].toFixed(1);
  }
  function headD(tip, from) {
    var dx = tip[0] - from[0], dy = tip[1] - from[1], L = Math.abs(dx) + Math.abs(dy) || 1;
    dx /= L; dy /= L;
    var bx = tip[0] - dx * 8.5, by = tip[1] - dy * 8.5;
    return "M" + tip[0].toFixed(1) + " " + tip[1].toFixed(1) + " L" + (bx - dy * 4.3).toFixed(1) + " " + (by + dx * 4.3).toFixed(1) + " L" + (bx + dy * 4.3).toFixed(1) + " " + (by - dx * 4.3).toFixed(1) + "Z";
  }

  /* Route every edge of a block. ctx: {canvas, wire, svg, edges:[{e, a, b, g, lab}], obstacles:[el], ch:{x,y}} */
  function routeAll(L) {
    var o = L.canvas.getBoundingClientRect();
    var W = L.canvas.scrollWidth, H = L.canvas.scrollHeight;
    L.wire.style.width = W + "px"; L.wire.style.height = H + "px";
    L.svg.setAttribute("width", W); L.svg.setAttribute("height", H);
    L.svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var obst = [];
    L.obstacles.forEach(function (x) { obst.push({ id: x.id, r: inflate(rectOf(x.el, o), 5), w: x.w || 3000 }); });
    var ch = L.channels(o);
    var E = L.edges.map(function (x) {
      return { x: x, A: rectOf(x.a, o), B: rectOf(x.b, o), lbl: x.lab ? { w: x.lab.offsetWidth, h: x.lab.offsetHeight } : null };
    });
    var ports = {};
    function key(id, s) { return id + "|" + s; }
    function solve(pass) {
      var placed = [];
      E.forEach(function (it) {
        var e = it.x.e;
        var pf = function (end, side) { var p = ports[key(end ? e.to : e.from, side)]; return p ? p[end ? "in" : "out"] : 0.5; };
        var cs = candidates(it.A, it.B, pf, ch), best = null, bs = Infinity;
        var others = pass ? E.filter(function (z) { return z !== it && z.route; }).map(function (z) { return { e: z.x.e, pts: z.route.pts }; }) : placed;
        cs.forEach(function (c) {
          var sc = scoreRoute(c, e, it.A, it.B, obst, others, it.lbl);
          if (sc < bs) { bs = sc; best = c; }
        });
        if (!best) {
          var p = port(it.A, "r"), q = port(it.B, "l");
          best = { pts: [p, [p[0] + 14, p[1]], [p[0] + 14, q[1]], q], sa: "r", sb: "l" };
        }
        it.route = best;
        placed.push({ e: e, pts: best.pts });
      });
    }
    solve(0);
    /* spread ports where one side carries edges in both directions */
    function spread() {
    var use = {};
    E.forEach(function (it) {
      var e = it.x.e, r = it.route;
      (use[key(e.from, r.sa)] = use[key(e.from, r.sa)] || { out: [], in: [], R: it.A, s: r.sa }).out.push(it.B);
      (use[key(e.to, r.sb)] = use[key(e.to, r.sb)] || { out: [], in: [], R: it.B, s: r.sb })["in"].push(it.A);
    });
    Object.keys(use).forEach(function (k) {
      var u = use[k];
      if (!u.out.length || !u["in"].length) return;
      var hz = u.s === "t" || u.s === "b";
      function mid(list) { return list.reduce(function (a, R) { return a + (hz ? (R.l + R.r) / 2 : (R.t + R.b) / 2); }, 0) / list.length; }
      var outFirst = mid(u.out) <= mid(u["in"]);
      ports[k] = { out: outFirst ? 0.32 : 0.68, "in": outFirst ? 0.68 : 0.32 };
    });
    }
    spread(); solve(1); spread(); solve(1);
    /* draw */
    L.svg.innerHTML = "";
    var labelsPlaced = [], crowded = [];
    E.forEach(function (it) {
      var e = it.x.e, pts = it.route.pts, n = pts.length;
      var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "dg-e dg-e-" + (e.style === "fail" ? "fail" : e.style === "dashed" ? "dashed" : "solid"));
      var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", pathD(pts, e.both ? 7 : 0, 7));
      g.appendChild(p);
      var h1 = document.createElementNS("http://www.w3.org/2000/svg", "path");
      h1.setAttribute("class", "dg-hd"); h1.setAttribute("d", headD(pts[n - 1], pts[n - 2]));
      g.appendChild(h1);
      if (e.both) {
        var h0 = document.createElementNS("http://www.w3.org/2000/svg", "path");
        h0.setAttribute("class", "dg-hd"); h0.setAttribute("d", headD(pts[0], pts[1]));
        g.appendChild(h0);
      }
      L.svg.appendChild(g);
      it.x.g = g;
      if (it.lbl) { var bad = placeLabel(it, obst, E, labelsPlaced, W, H, ch); if (bad) crowded.push(bad); }
    });
    return crowded;
  }

  function placeLabel(it, obst, E, done, W, H, ch) {
    var pts = it.route.pts, w = it.lbl.w, h = it.lbl.h, best = null, bs = Infinity, e = it.x.e, bestSeg = null;
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], L = segLen(a, b), hz = horiz(a, b);
      var fs = [0.5, 0.3, 0.7, 0.18, 0.82];
      var stp = Math.max(0.01, Math.min(0.05, 12 / Math.max(L, 1)));
      for (var q = 0.06; q < 0.95; q += stp) fs.push(q);
      (hz ? ch.x : ch.y).forEach(function (v) {
        var a0 = hz ? a[0] : a[1], b0 = hz ? b[0] : b[1];
        if (b0 !== a0) { var f = (v - a0) / (b0 - a0); if (f > 0.02 && f < 0.98) fs.push(f); }
      });
      var shifts = hz ? [0] : [0, -(w / 2 - 7), w / 2 - 7];
      fs.forEach(function (f) { shifts.forEach(function (sh) {
        var x = a[0] + (b[0] - a[0]) * f + sh, y = a[1] + (b[1] - a[1]) * f;
        var cl = Math.max(0, Math.min(W - w, x - w / 2)), ct = Math.max(0, Math.min(H - h, y - h / 2));
        var R = { l: cl, t: ct, r: cl + w, b: ct + h };
        var s = 0, room = hz ? L - w : L - h;
        if (room < 8) s += 400 + (8 - room) * 4;
        obst.forEach(function (o) {
          var ov = Math.max(0, Math.min(R.r, o.r.r - 5) - Math.max(R.l, o.r.l + 5)) * Math.max(0, Math.min(R.b, o.r.b - 5) - Math.max(R.t, o.r.t + 5));
          if (ov > 0) s += 800 + ov;
        });
        done.forEach(function (D) {
          var ov = Math.max(0, Math.min(R.r, D.r) - Math.max(R.l, D.l)) * Math.max(0, Math.min(R.b, D.b) - Math.max(R.t, D.t));
          if (ov > 0) s += 2000 + ov;
        });
        E.forEach(function (z) {
          if (z === it || !z.route) return;
          for (var k = 0; k < z.route.pts.length - 1; k++) if (segHits(z.route.pts[k], z.route.pts[k + 1], R)) s += 120;
        });
        if (Math.abs(cl - (x - w / 2)) > 1 || Math.abs(ct - (y - h / 2)) > 1) s += 300;
        s += Math.abs(f - 0.5) * 30 + (hz ? 0 : 10) - Math.min(L, 300) * 0.05 + (sh ? 40 : 0);
        if (s < bs) { bs = s; best = R; bestSeg = { hz: hz, x: a[0], y: a[1], y2: b[1], w: w, h: h, hit: false }; }
        if (best === R) bestSeg.hit = s >= 800;
      }); });
    }
    if (!best) return null;
    done.push(best);
    it.x.lab.style.left = Math.max(0, Math.min(W - w, best.l)) + "px";
    it.x.lab.style.top = Math.max(0, Math.min(H - h, best.t)) + "px";
    return bestSeg && bestSeg.hit ? bestSeg : null;
  }

  /* Shared plumbing for lanes and graph: wire layer, labels, hover, screen-reader list, resize. */
  function wiring(blk, canvas, edges, lookup, ctx, nameOf) {
    var wire = el("div", "dg-wire", null, { "aria-hidden": "true" });
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    wire.appendChild(svg);
    canvas.appendChild(wire);
    var plates = el("div", "dg-plates", null, { "aria-hidden": "true" });
    canvas.appendChild(plates);
    var list = [], sr = el("ul", "dg-sr", null, { "aria-label": "Connections" });
    edges.forEach(function (e) {
      var a = lookup(e.from), b = lookup(e.to);
      if (!a || !b) { if (window.console) console.warn("diagram", ctx.d.id, "edge skipped", e.from, e.to); return; }
      var lt = pick(e, "label", ctx), dt = pick(e, "detail", ctx), lab = null;
      if (lt || dt) {
        lab = el("div", "dg-elb dg-e-" + (e.style || "solid"));
        if (lt) addText(lab, lt);
        if (dt) lab.appendChild(addText(el("small"), dt));
        plates.appendChild(lab);
      }
      list.push({ e: e, a: a, b: b, lab: lab });
      sr.appendChild(el("li", null, "From " + nameOf(e.from) + (e.both ? " to and from " : " to ") + nameOf(e.to) + (lt || dt ? ": " + [lt, dt].filter(Boolean).join(", ") : "")));
    });
    if (list.length) blk.appendChild(sr);
    /* hover / focus: light the node's own connections */
    function on(id, node) {
      blk.classList.add("dg-hi");
      node.classList.add("is-hi");
      list.forEach(function (x) {
        if (x.e.from !== id && x.e.to !== id) return;
        if (x.g) x.g.classList.add("is-hi");
        if (x.lab) x.lab.classList.add("is-hi");
        x.a.classList.add("is-hi"); x.b.classList.add("is-hi");
      });
    }
    function off() {
      blk.classList.remove("dg-hi");
      [].forEach.call(blk.querySelectorAll(".is-hi"), function (n) { n.classList.remove("is-hi"); });
    }
    var linked = {};
    list.forEach(function (x) { linked[x.e.from] = linked[x.e.to] = 1; });
    Object.keys(linked).forEach(function (id) {
      var n = lookup(id);
      if (!n || !n.classList.contains("dg-node")) return;
      n.setAttribute("tabindex", "0");
      n.addEventListener("mouseenter", function () { on(id, n); });
      n.addEventListener("mouseleave", off);
      n.addEventListener("focus", function () { on(id, n); });
      n.addEventListener("blur", off);
    });
    return { wire: wire, svg: svg, edges: list };
  }

  /* Tracks: build grid-template strings from logical sizes and remember where each logical piece sits. */
  function trackPos(sizes, gridEl, axis) {
    var cs = getComputedStyle(gridEl)[axis === "x" ? "gridTemplateColumns" : "gridTemplateRows"].split(" ").map(parseFloat);
    var pos = [], at = 0;
    cs.forEach(function (v) { pos.push([at, at + v]); at += v; });
    return pos;
  }

  function estLabel(e, ctx) {
    var t = [pick(e, "label", ctx), pick(e, "detail", ctx)].filter(Boolean);
    if (!t.length) return null;
    var w = Math.min(190, Math.max.apply(null, t.map(function (s) { return s.length * 7.1 + 16; })));
    var lines = t.reduce(function (a, s) { return a + Math.ceil((s.length * 7.1 + 16) / 190); }, 0);
    return { w: w, h: lines * 17 + 6 };
  }

  /* After routing, a label that could only sit on top of a box asks for its channel to be widened (once per size). */
  function widenFor(grid, canvas, crowded, cols, rows, isGap) {
    var o = canvas.getBoundingClientRect(), g = grid.getBoundingClientRect(), ox = g.left - o.left, oy = g.top - o.top;
    var px = trackPos(null, grid, "x"), py = trackPos(null, grid, "y"), changed = false;
    crowded.forEach(function (c) {
      var list = c.hz ? py : px, v = c.hz ? c.y - oy : c.x - ox, need = c.hz ? c.h + 16 : c.w + 18;
      for (var i = 0; i < list.length; i++) {
        if (v >= list[i][0] - 1 && v <= list[i][1] + 1 && isGap(c.hz ? "y" : "x", i)) {
          var arr = c.hz ? rows : cols, cur = list[i][1] - list[i][0];
          if (cur < need && (c.hz || need - cur <= g.width * 0.18)) { arr[i] = Math.ceil(need) + "px"; changed = true; }
          break;
        }
      }
    });
    if (changed) { grid.style.gridTemplateColumns = cols.join(" "); grid.style.gridTemplateRows = rows.join(" "); }
    return changed;
  }

  /* Last resort for a label on a vertical line with no room beside it: open the gap between the two
     stacked boxes nearest the middle of the line, so the label sits between them. Undone on the next fit. */
  function openGap(canvas, crowded, undo) {
    var o = canvas.getBoundingClientRect(), nodes = [].slice.call(canvas.querySelectorAll(".dg-node")), changed = false;
    crowded.forEach(function (c) {
      if (c.hz) return;
      var y1 = Math.min(c.y, c.y2), y2 = Math.max(c.y, c.y2), mid = (y1 + y2) / 2;
      var col = nodes.map(function (n) { var r = n.getBoundingClientRect(); return { n: n, l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top }; })
        .filter(function (q) { return q.l < c.x + c.w / 2 && q.r > c.x - c.w / 2 && q.b > y1 - 4 && q.t < y2 + 4; })
        .sort(function (a, b) { return a.t - b.t; });
      var best = null, bd = Infinity;
      for (var i = 1; i < col.length; i++) {
        var gt = col[i - 1].b, gb = col[i].t;
        if (gb < gt) continue;
        var d = Math.abs((gt + gb) / 2 - mid);
        if (d < bd) { bd = d; best = { z: col[i].n, gap: gb - gt }; }
      }
      var need = c.h + 18;
      if (best && best.gap < need) {
        var cur = parseFloat(best.z.style.marginTop) || 0;
        undo.push([best.z, best.z.style.marginTop]);
        best.z.style.marginTop = (cur + need - best.gap) + "px";
        changed = true;
      }
    });
    return changed;
  }

  /* ------------------------------------------------------------------ lanes */
  function lanesEl(b, ctx) {
    var blk = el("div", "dg-blk dg-lanes");
    var title = pick(b, "title", ctx);
    if (title) blk.appendChild(blockTitle(title));
    blk.appendChild(el("p", "dg-hint", "The diagram is wider than the screen: scroll sideways to see all of it."));
    var scroll = el("div", "dg-scroll"), canvas = el("div", "dg-canvas"), grid = el("div", "dg-grid");
    scroll.appendChild(canvas); canvas.appendChild(grid); blk.appendChild(scroll);
    var lanes = b.lanes || [], LN = lanes.length, laneIx = {}, nodes = b.nodes || [], C = 1;
    lanes.forEach(function (l, i) { laneIx[l.id] = i; });
    nodes.forEach(function (n) { C = Math.max(C, n.col || 1); });
    var labelled = lanes.some(function (l) { return l.label || l.detail || l.note; });
    var byId = {}, cells = {}, names = {}, obstacles = [];
    var bands = [], labels = [], phases = [];
    lanes.forEach(function (l, i) {
      var r = role(l.role);
      if (labelled) {
        bands.push(el("div", "dg-band dg-r-" + r + (i === LN - 1 ? " is-last is-lastc" : ""), null, { "aria-hidden": "true" }));
        var lab = el("div", "dg-llabel dg-r-" + r);
        if (l.label) lab.appendChild(addText(el("b"), pick(l, "label", ctx)));
        if (l.detail) lab.appendChild(addText(el("span"), pick(l, "detail", ctx)));
        if (l.note) lab.appendChild(addText(el("span"), pick(l, "note", ctx)));
        labels.push(lab);
      }
    });
    (b.phases || []).forEach(function (p) { var pe = addText(el("div", "dg-phase"), pick(p, "label", ctx)); phases.push({ p: p, el: pe }); obstacles.push({ id: "~", el: pe, w: 900 }); });
    bands.forEach(function (x) { grid.appendChild(x); });
    labels.forEach(function (x) { grid.appendChild(x); });
    phases.forEach(function (x) { grid.appendChild(x.el); });
    var order = nodes.slice().sort(function (a, c) { return (a.col || 1) - (c.col || 1) || (laneIx[a.lane] || 0) - (laneIx[c.lane] || 0); });
    order.forEach(function (n) {
      var li = laneIx[n.lane] != null ? laneIx[n.lane] : 0, k = li + "|" + (n.col || 1);
      var crole = labelled ? role((lanes[li] || {}).role) : null;
      var ne = nodeEl(n, ctx, crole);
      var ll = labelled ? pick(lanes[li] || {}, "label", ctx) : "";
      if (ll) {
        var mt = ne.querySelector(".dg-meta");
        if (!mt) { mt = el("div", "dg-meta dg-meta-lt"); ne.insertBefore(mt, ne.firstChild); }
        mt.insertBefore(el("span", "dg-lt dg-mk dg-r-" + role((lanes[li] || {}).role), lines(ll).join(" ")), mt.firstChild);
      }
      byId[n.id] = ne; names[n.id] = lines(pick(n, "label", ctx)).join(" ");
      if (!cells[k]) { cells[k] = { li: li, c: n.col || 1, el: el("div", "dg-cell") }; grid.appendChild(cells[k].el); }
      cells[k].el.appendChild(ne);
      obstacles.push({ id: n.id, el: ne });
      (ctx.about[n.id] || []).forEach(function (nb) {
        var an = addText(el("p", "dg-anote"), pick(nb, "text", ctx));
        ctx.used.push(nb);
        cells[k].el.appendChild(an);
        obstacles.push({ id: "~", el: an });
      });
    });
    spaceLinked(cells, b.edges || [], byId);
    var W = wiring(blk, canvas, b.edges || [], function (id) { return byId[id]; }, ctx, function (id) { return names[id] || id; });
    var est = (b.edges || []).map(function (e) { return estLabel(e, ctx); });
    function colOf(id) { var n = nodes.filter(function (x) { return x.id === id; })[0]; return n ? n.col || 1 : 1; }
    function laneOf(id) { var n = nodes.filter(function (x) { return x.id === id; })[0]; return n ? laneIx[n.lane] || 0 : 0; }
    var LBL = labelled ? 136 : 0, MINC = 124, MINL = 150, mode = null, M = null;

    var cellOrder = Object.keys(cells).map(function (k) { return cells[k]; }).sort(function (a, z) { return a.c - z.c || a.li - z.li; });
    function plan(m) {
      var gx = {}, gy = {};
      if (m === "l") {
        /* one column in time order; each box names its lane */
        var lrows = [], lix = {}, lph = {}, lgut = [], seen = {};
        cellOrder.forEach(function (c, i) {
          if (i) { lgut.push(lrows.length); lrows.push("30px"); }
          phases.forEach(function (ph, pi) { if (!seen[pi] && ph.p.fromCol <= c.c) { seen[pi] = 1; lph[pi] = lrows.length; lrows.push("auto"); } });
          lix[c.li + "|" + c.c] = lrows.length; lrows.push("auto");
        });
        lrows.push("12px");
        return { m: m, min: 200, cols: ["30px", "minmax(0,1fr)", "30px"], rows: lrows, lix: lix, phRow: lph, gutIx: lgut };
      }
      if (m === "h") {
        for (var c = 1; c < C; c++) gx[c] = 34;
        (b.edges || []).forEach(function (e, i) {
          var s = est[i]; if (!s) return;
          var a = colOf(e.from), z = colOf(e.to);
          if (a !== z) { var g = Math.min(a, z); gx[g] = Math.max(gx[g], Math.min(s.w, 150) + 22); }
        });
        var w = LBL + 24, cols = [];
        if (labelled) cols.push(LBL + "px");
        cols.push("12px");
        var colIx = {}, gutIx = [];
        for (c = 1; c <= C; c++) {
          if (c > 1) { gutIx.push(cols.length); cols.push(gx[c - 1] + "px"); w += gx[c - 1]; }
          colIx[c] = cols.length; cols.push("minmax(" + MINC + "px,1fr)"); w += MINC;
        }
        cols.push("12px");
        var rows = [], laneRow = [], phaseRow = -1;
        if (phases.length) { phaseRow = rows.length; rows.push("auto"); }
        for (var i = 0; i < LN; i++) { laneRow[i] = rows.length; rows.push("auto"); }
        return { m: m, min: w, cols: cols, rows: rows, colIx: colIx, laneRow: laneRow, phaseRow: phaseRow, gutIx: gutIx };
      }
      /* vertical: lanes become columns, time runs down */
      for (var r = 1; r < C; r++) gy[r] = 30;
      (b.edges || []).forEach(function (e, i) {
        var s = est[i]; if (!s) return;
        var a = colOf(e.from), z = colOf(e.to);
        if (a !== z && laneOf(e.from) === laneOf(e.to)) { var g = Math.min(a, z); gy[g] = Math.max(gy[g], s.h + 22); }
      });
      var vcols = ["8px"], laneCol = [], laneGut = {}, lg = {}, extra = 0;
      (b.edges || []).forEach(function (e, i) {
        var s = est[i]; if (!s) return;
        var a = laneOf(e.from), z = laneOf(e.to);
        if (Math.abs(a - z) === 1 && colOf(e.from) === colOf(e.to)) { var g = Math.min(a, z); lg[g] = Math.max(lg[g] || 0, Math.min(s.w, 160) + 24 - 36); }
      });
      for (i = 0; i < LN; i++) {
        laneCol[i] = vcols.length; vcols.push("minmax(" + MINL + "px,420px)");
        if (i < LN - 1 && lg[i] > 0) { laneGut[i] = vcols.length; vcols.push(Math.round(lg[i]) + "px"); extra += lg[i]; }
      }
      vcols.push("8px");
      var vrows = [], head = -1, rowIx = {}, phRow = {}, vgut = [];
      if (labelled) { head = vrows.length; vrows.push("auto"); }
      vrows.push("12px");
      for (r = 1; r <= C; r++) {
        if (r > 1) { vgut.push(vrows.length); vrows.push(gy[r - 1] + "px"); }
        phases.forEach(function (ph, pi) { if (ph.p.fromCol === r) { phRow[pi] = vrows.length; vrows.push("auto"); } });
        rowIx[r] = vrows.length; vrows.push("auto");
      }
      vrows.push("28px");
      return { m: m, min: 16 + LN * MINL + extra, cols: vcols, rows: vrows, laneCol: laneCol, laneGut: laneGut, head: head, rowIx: rowIx, phRow: phRow, gutIx: vgut };
    }
    function apply(P) {
      M = P;
      blk.classList.toggle("dg-v", P.m === "v");
      blk.classList.toggle("dg-lin", P.m === "l");
      grid.style.gridTemplateColumns = P.cols.join(" ");
      grid.style.gridTemplateRows = P.rows.join(" ");
      var i;
      bands.concat(labels).forEach(function (x) { x.style.display = P.m === "l" ? "none" : ""; });
      if (P.m === "l") {
        phases.forEach(function (x, pi) { x.el.style.gridColumn = "1 / -1"; x.el.style.gridRow = (P.phRow[pi] + 1) + ""; });
        Object.keys(cells).forEach(function (k) {
          var c = cells[k];
          c.el.style.gridColumn = "2"; c.el.style.gridRow = (P.lix[c.li + "|" + c.c] + 1) + ""; c.el.style.padding = "0";
        });
      } else if (P.m === "h") {
        bands.forEach(function (x, i2) { x.style.gridColumn = "1 / -1"; x.style.gridRow = (P.laneRow[i2] + 1) + ""; });
        labels.forEach(function (x, i2) { x.style.gridColumn = "1"; x.style.gridRow = (P.laneRow[i2] + 1) + ""; });
        phases.forEach(function (x) {
          x.el.style.gridRow = (P.phaseRow + 1) + "";
          x.el.style.gridColumn = (P.colIx[x.p.fromCol] + 1) + " / " + (P.colIx[Math.min(C, x.p.toCol)] + 2);
        });
        Object.keys(cells).forEach(function (k) {
          var c = cells[k];
          c.el.style.gridColumn = (P.colIx[c.c] + 1) + ""; c.el.style.gridRow = (P.laneRow[c.li] + 1) + "";
          c.el.style.padding = "16px 0";
        });
      } else {
        bands.forEach(function (x, i2) { x.style.gridColumn = (P.laneCol[i2] + 1) + " / " + ((P.laneGut[i2] != null ? P.laneGut[i2] : P.laneCol[i2]) + 2); x.style.gridRow = "1 / -1"; });
        labels.forEach(function (x, i2) { x.style.gridColumn = (P.laneCol[i2] + 1) + " / " + ((P.laneGut[i2] != null ? P.laneGut[i2] : P.laneCol[i2]) + 2); x.style.gridRow = (P.head + 1) + ""; });
        phases.forEach(function (x, pi) { x.el.style.gridColumn = "1 / -1"; x.el.style.gridRow = (P.phRow[pi] + 1) + ""; });
        Object.keys(cells).forEach(function (k) {
          var c = cells[k];
          c.el.style.gridColumn = (P.laneCol[c.li] + 1) + ""; c.el.style.gridRow = (P.rowIx[c.c] + 1) + "";
          c.el.style.padding = "0 18px";
        });
      }
      for (i = 0; i < bands.length; i++) bands[i].classList.toggle("is-lastc", i === bands.length - 1);
    }
    var Lr = {
      canvas: canvas, wire: W.wire, svg: W.svg, edges: W.edges, obstacles: obstacles,
      channels: function (o) {
        var gr = grid.getBoundingClientRect(), ox = gr.left - o.left, oy = gr.top - o.top, ch = { x: [], y: [] };
        var px = trackPos(null, grid, "x"), py = trackPos(null, grid, "y");
        if (M.m === "l") {
          ch.x.push(ox + px[0][1] / 2, ox + (px[2][0] + px[2][1]) / 2);
          M.gutIx.forEach(function (i) { ch.y.push(oy + (py[i][0] + py[i][1]) / 2); });
        } else if (M.m === "h") {
          M.gutIx.forEach(function (i) { ch.x.push(ox + (px[i][0] + px[i][1]) / 2); });
          M.laneRow.forEach(function (i, k) { if (k) ch.y.push(oy + py[i][0]); });
        } else {
          M.gutIx.forEach(function (i) { ch.y.push(oy + (py[i][0] + py[i][1]) / 2); });
          M.laneCol.forEach(function (i, k) {
            if (!k) return;
            var gi = M.laneGut[k - 1];
            ch.x.push(ox + (gi != null ? (px[gi][0] + px[gi][1]) / 2 : px[i][0]));
          });
        }
        return ch;
      }
    };
    function relayout(w) {
      var ph = plan("h"), pv = plan("v");
      var effH = ph.min > w ? 0 : MINC * (w - (ph.min - C * MINC)) / (C * MINC);
      var P = effH >= 128 ? ph : pv.min <= w ? pv : plan("l");
      var scrolling = P.min > w;
      blk.classList.toggle("dg-is-scroll", scrolling);
      canvas.style.minWidth = scrolling ? P.min + "px" : "";
      if (!M || M.m !== P.m || M.cols.join() !== P.cols.join()) apply(P);
    }
    var widened = false, gapUndo = [];
    ctx.layouts.push({ el: blk, fit: function (w) { widened = false; M = null; gapUndo.splice(0).reverse().forEach(function (u) { u[0].style.marginTop = u[1]; }); relayout(w); }, route: function () {
      var c = routeAll(Lr);
      if (c.length && !widened && M) {
        widened = true;
        var cols = M.cols.slice(), rows = M.rows.slice();
        var gaps = { x: M.m === "h" ? M.gutIx.slice() : M.m === "l" ? [0, 2] : [], y: M.m === "h" ? [] : M.gutIx.slice() };
        if (M.m === "v") Object.keys(M.laneGut).forEach(function (k) { gaps.x.push(M.laneGut[k]); });
        if (widenFor(grid, canvas, c, cols, rows, function (ax, i) { return /^\d+(\.\d+)?px$/.test((ax === "x" ? cols : rows)[i]); })) c = routeAll(Lr);
        if (c.length && openGap(canvas, c, gapUndo)) routeAll(Lr);
      }
    } });
    return blk;
  }

  /* Two consecutive boxes in one cell that are joined by an edge get room for the arrow. */
  function spaceLinked(cells, edges, byId) {
    Object.keys(cells).forEach(function (k) {
      var kids = [].slice.call(cells[k].el.children);
      for (var i = 1; i < kids.length; i++) {
        var a = kids[i - 1], z = kids[i];
        var joined = edges.some(function (e) { return (byId[e.from] === a && byId[e.to] === z) || (byId[e.from] === z && byId[e.to] === a); });
        if (joined) z.style.marginTop = "18px";
      }
    });
  }

  /* A cell holding several boxes of one group: if its own edges cannot be drawn as a simple stack
     (a box feeding several others, or a link that skips a box), lay it out in ranked sub-columns. */
  function layerCell(cell, edges, byId, ctx) {
    var its = cell.items;
    if (its.length < 3) return;
    var ids = its.map(function (it) { return it.n.id; }), inner = edges.filter(function (e) { return ids.indexOf(e.from) >= 0 && ids.indexOf(e.to) >= 0 && e.from !== e.to; });
    if (!inner.length) return;
    var fan = {}, skip = false;
    inner.forEach(function (e) { fan[e.from] = (fan[e.from] || 0) + 1; if (Math.abs(ids.indexOf(e.from) - ids.indexOf(e.to)) > 1) skip = true; });
    var many = Object.keys(fan).some(function (k) { return fan[k] > 1; });
    if (!skip && !many) return;
    var rank = {}, linked = {};
    ids.forEach(function (id) { rank[id] = 0; });
    inner.forEach(function (e) { linked[e.from] = linked[e.to] = 1; });
    for (var pass = 0; pass < ids.length; pass++) inner.forEach(function (e) { if (rank[e.to] < rank[e.from] + 1) rank[e.to] = rank[e.from] + 1; });
    var prev = 0;
    ids.forEach(function (id) { if (linked[id]) prev = rank[id]; else rank[id] = prev; });
    var R = 0;
    ids.forEach(function (id) { R = Math.max(R, rank[id]); });
    if (!R) return;
    var gap = 40;
    inner.forEach(function (e) { var s = estLabel(e, ctx); if (s) gap = Math.max(gap, Math.min(s.w, 160) + 30); });
    var subs = [];
    for (var r = 0; r <= R; r++) subs.push(el("div", "dg-sub"));
    var kids = [].slice.call(cell.el.children), cur = null;
    kids.forEach(function (k) {
      var id = null;
      Object.keys(byId).forEach(function (x) { if (byId[x] === k) id = x; });
      if (id != null && rank[id] != null) cur = subs[rank[id]];
      (cur || subs[0]).appendChild(k);
    });
    subs.forEach(function (sd) { cell.el.appendChild(sd); });
    cell.el.classList.add("is-layer");
    cell.el.style.columnGap = gap + "px";
    cell.layers = R + 1; cell.gap = gap;
  }

  /* ------------------------------------------------------------------ graph */
  function graphEl(b, ctx) {
    var blk = el("div", "dg-blk dg-graph");
    var title = pick(b, "title", ctx);
    if (title) blk.appendChild(blockTitle(title));
    blk.appendChild(el("p", "dg-hint", "The diagram is wider than the screen: scroll sideways to see all of it."));
    var scroll = el("div", "dg-scroll"), canvas = el("div", "dg-canvas"), grid = el("div", "dg-grid");
    scroll.appendChild(canvas); canvas.appendChild(grid); blk.appendChild(scroll);
    var groups = b.groups || [], nodes = b.nodes || [], G = {}, roots = [];
    groups.forEach(function (g) { G[g.id] = { g: g, kids: [], nodes: [], depth: 0 }; });
    groups.forEach(function (g) { if (g.parent && G[g.parent]) G[g.parent].kids.push(g.id); else roots.push(g.id); });
    groups.forEach(function (g) { var d = 0, p = g.parent; while (p && G[p] && d < 9) { d++; p = G[p].g.parent; } G[g.id].depth = d; });
    var fine = nodes.some(function (n) { return n.col != null && n.row != null; });
    var items = nodes.map(function (n, i) {
      var gid = n.group && G[n.group] ? n.group : null, c, r;
      if (fine && n.col != null) { c = n.col; r = n.row != null ? n.row : 1; }
      else if (gid) { c = G[gid].g.col || 1; r = G[gid].g.row || 1; }
      else { c = 1; r = i + 1; }
      var it = { n: n, g: gid, c: c, r: r };
      if (gid) G[gid].nodes.push(it);
      return it;
    });
    var byId = {}, names = {}, obstacles = [], frames = {}, flabels = {};
    /* DOM in reading order: each group's label, then its boxes and inner groups, ordered by position */
    var cellMap = {};
    function cellFor(it) {
      var k = (it.g || "") + "|" + it.c + "|" + it.r;
      if (!cellMap[k]) { cellMap[k] = { g: it.g, c: it.c, r: it.r, el: el("div", "dg-cell"), items: [] }; }
      return cellMap[k];
    }
    function anchor(gid) {
      var best = null;
      function walk(id) {
        G[id].nodes.forEach(function (it) { if (!best || it.c < best.c || (it.c === best.c && it.r < best.r)) best = it; });
        G[id].kids.forEach(walk);
      }
      walk(gid);
      return best || { c: G[gid].g.col || 1, r: G[gid].g.row || 1 };
    }
    function emitNode(it) {
      var crole = it.g ? role(G[it.g].g.role) : null;
      var ne = nodeEl(it.n, ctx, crole);
      byId[it.n.id] = ne; names[it.n.id] = lines(pick(it.n, "label", ctx)).join(" ");
      var cell = cellFor(it);
      if (!cell.items.length) grid.appendChild(cell.el);
      cell.items.push(it);
      cell.el.appendChild(ne);
      obstacles.push({ id: it.n.id, el: ne });
      (ctx.about[it.n.id] || []).forEach(function (nb) { ctx.used.push(nb); var an = addText(el("p", "dg-anote"), pick(nb, "text", ctx)); cell.el.appendChild(an); obstacles.push({ id: "~", el: an }); });
    }
    function emit(list) {
      list.sort(function (a, z) { return a.c - z.c || a.r - z.r; }).forEach(function (x) {
        if (x.it) { emitNode(x.it); return; }
        var gg = G[x.gid].g, r = role(gg.role);
        var fr = el("div", "dg-frame dg-r-" + r + (gg.style === "dashed" ? " dg-dashed" : ""), null, { "aria-hidden": "true" });
        grid.appendChild(fr); frames[x.gid] = fr;
        var fl = el("div", "dg-flabel dg-r-" + r);
        if (gg.label) fl.appendChild(addText(el("b", "dg-mk dg-r-" + r), pick(gg, "label", ctx)));
        var note = pick(gg, "note", ctx);
        if (note) fl.appendChild(addText(el("span"), note));
        grid.appendChild(fl); flabels[x.gid] = fl;
        names[x.gid] = lines(pick(gg, "label", ctx)).join(" ");
        obstacles.push({ id: x.gid, el: fl, w: 1600 });
        var inner = G[x.gid].nodes.map(function (it) { return { it: it, c: it.c, r: it.r }; })
          .concat(G[x.gid].kids.map(function (k) { var a = anchor(k); return { gid: k, c: a.c, r: a.r }; }));
        emit(inner);
      });
    }
    emit(items.filter(function (it) { return !it.g; }).map(function (it) { return { it: it, c: it.c, r: it.r }; })
      .concat(roots.map(function (k) { var a = anchor(k); return { gid: k, c: a.c, r: a.r }; })));
    if (!fine) {
      blk.classList.add("dg-coarse");
      Object.keys(cellMap).forEach(function (k) { layerCell(cellMap[k], b.edges || [], byId, ctx); });
    }
    spaceLinked(cellMap, b.edges || [], byId);
    var W = wiring(blk, canvas, b.edges || [], function (id) { return byId[id] || frames[id]; }, ctx, function (id) { return names[id] || id; });
    var est = (b.edges || []).map(function (e) { return estLabel(e, ctx); });
    var cellList = Object.keys(cellMap).map(function (k) { return cellMap[k]; });

    /* modes: as drawn, turned a quarter (columns become rows), or one column */
    function coords(m) {
      var pos = {};
      if (m === "n") cellList.forEach(function (c) { pos[c.g + "|" + c.c + "|" + c.r] = [c.c, c.r]; });
      else if (m === "t") cellList.forEach(function (c) { pos[c.g + "|" + c.c + "|" + c.r] = [c.r, c.c]; });
      else {
        var row = 0;
        [].forEach.call(grid.children, function (ch) {
          cellList.forEach(function (c) { if (c.el === ch) pos[c.g + "|" + c.c + "|" + c.r] = [1, ++row]; });
        });
      }
      /* compress to consecutive indices */
      var xs = {}, ys = {};
      Object.keys(pos).forEach(function (k) { xs[pos[k][0]] = 1; ys[pos[k][1]] = 1; });
      var xl = Object.keys(xs).map(Number).sort(function (a, z) { return a - z; }), yl = Object.keys(ys).map(Number).sort(function (a, z) { return a - z; });
      Object.keys(pos).forEach(function (k) { pos[k] = [xl.indexOf(pos[k][0]) + 1, yl.indexOf(pos[k][1]) + 1]; });
      return { pos: pos, C: xl.length, R: yl.length };
    }
    function rectOfGroup(gid, pos) {
      var R = null;
      function grow(c, r) { if (!R) R = { c1: c, c2: c, r1: r, r2: r }; else { R.c1 = Math.min(R.c1, c); R.c2 = Math.max(R.c2, c); R.r1 = Math.min(R.r1, r); R.r2 = Math.max(R.r2, r); } }
      G[gid].nodes.forEach(function (it) { var p = pos[it.g + "|" + it.c + "|" + it.r]; grow(p[0], p[1]); });
      G[gid].kids.forEach(function (k) { var q = rectOfGroup(k, pos); if (q) { grow(q.c1, q.r1); grow(q.c2, q.r2); } });
      return R;
    }
    function spanOf(id, P) {
      if (frames[id]) return P.fr[id];
      var it = items.filter(function (x) { return x.n.id === id; })[0];
      if (!it) return null;
      var p = P.pos[it.g + "|" + it.c + "|" + it.r];
      return { c1: p[0], c2: p[0], r1: p[1], r2: p[1] };
    }
    var MINC = 128, PAD = 14;
    function plan(m) {
      var K = coords(m), fr = {}, fl = [];
      Object.keys(frames).forEach(function (gid) { var R = rectOfGroup(gid, K.pos); if (R) { R.id = gid; R.d = G[gid].depth; fr[gid] = R; fl.push(R); } });
      var P = { m: m, pos: K.pos, fr: fr, C: K.C, R: K.R };
      var gx = {}, gy = {}, c, r;
      for (c = 1; c < K.C; c++) gx[c] = 36;
      for (r = 1; r < K.R; r++) gy[r] = 34;
      (b.edges || []).forEach(function (e, i) {
        var s = est[i], A = spanOf(e.from, P), B = spanOf(e.to, P);
        if (!s || !A || !B) return;
        if (A.c2 + 1 === B.c1) gx[A.c2] = Math.max(gx[A.c2], Math.min(s.w, 160) + 26);
        else if (B.c2 + 1 === A.c1) gx[B.c2] = Math.max(gx[B.c2], Math.min(s.w, 160) + 26);
        else if (A.c2 < B.c1 || B.c2 < A.c1) return;
        else if (A.r2 + 1 === B.r1) gy[A.r2] = Math.max(gy[A.r2], s.h + 24);
        else if (B.r2 + 1 === A.r1) gy[B.r2] = Math.max(gy[B.r2], s.h + 24);
      });
      var cmin = {};
      cellList.forEach(function (c) {
        var p = K.pos[c.g + "|" + c.c + "|" + c.r];
        var need = m !== "l" && c.layers ? c.layers * MINC + (c.layers - 1) * c.gap : MINC;
        cmin[p[0]] = Math.max(cmin[p[0]] || MINC, need);
      });
      function build(N, gut, lo, hi, sz, isRow) {
        var t = [], ix = { content: {}, a: {}, z: {}, gut: [], side: [] }, min = 0;
        if (!isRow) { ix.side.push(0); t.push("20px"); min += 20; }
        for (var k = 1; k <= N; k++) {
          if (k > 1) { ix.gut.push(t.length); t.push(gut[k - 1] + "px"); min += gut[k - 1]; }
          var st = fl.filter(function (f) { return f[lo] === k; }), ds = {};
          st.forEach(function (f) { ds[f.d] = 1; });
          Object.keys(ds).map(Number).sort(function (a, z) { return a - z; }).forEach(function (d) {
            var at = t.length; t.push(isRow ? "auto" : PAD + "px"); min += isRow ? 40 : PAD;
            st.forEach(function (f) { if (f.d === d) ix.a[f.id] = at; });
          });
          var cm = cmin[k] || MINC;
          ix.content[k] = t.length; t.push(isRow ? sz : "minmax(" + cm + "px," + (cm / MINC).toFixed(2) + "fr)"); min += isRow ? 60 : cm;
          if (!isRow) ix.csum = (ix.csum || 0) + cm;
          var en = fl.filter(function (f) { return f[hi] === k; }), de = {};
          en.forEach(function (f) { de[f.d] = 1; });
          Object.keys(de).map(Number).sort(function (a, z) { return z - a; }).forEach(function (d) {
            var at = t.length; t.push(PAD + "px"); min += PAD;
            en.forEach(function (f) { if (f.d === d) ix.z[f.id] = at; });
          });
        }
        if (!isRow) { ix.side.push(t.length); t.push("20px"); min += 20; }
        return { t: t, ix: ix, min: min };
      }
      P.X = build(K.C, gx, "c1", "c2", null, false);
      P.Y = build(K.R, gy, "r1", "r2", "auto", true);
      P.min = P.X.min + 4;
      return P;
    }
    var M = null;
    function apply(P) {
      M = P;
      grid.style.gridTemplateColumns = P.X.t.join(" ");
      grid.style.gridTemplateRows = P.Y.t.join(" ");
      Object.keys(frames).forEach(function (gid) {
        var f = P.fr[gid], fe = frames[gid], le = flabels[gid];
        if (!f) { fe.style.display = le.style.display = "none"; return; }
        fe.style.display = le.style.display = "";
        fe.style.gridColumn = (P.X.ix.a[gid] + 1) + " / " + (P.X.ix.z[gid] + 2);
        fe.style.gridRow = (P.Y.ix.a[gid] + 1) + " / " + (P.Y.ix.z[gid] + 2);
        le.style.gridColumn = (P.X.ix.a[gid] + 1) + " / " + (P.X.ix.z[gid] + 2);
        le.style.gridRow = (P.Y.ix.a[gid] + 1) + "";
      });
      cellList.forEach(function (c) {
        if (c.layers) c.el.classList.toggle("is-flat", P.m === "l");
        var p = P.pos[c.g + "|" + c.c + "|" + c.r];
        c.el.style.gridColumn = (P.X.ix.content[p[0]] + 1) + "";
        c.el.style.gridRow = (P.Y.ix.content[p[1]] + 1) + "";
      });
    }
    var Lr = {
      canvas: canvas, wire: W.wire, svg: W.svg, edges: W.edges, obstacles: obstacles,
      channels: function (o) {
        var gr = grid.getBoundingClientRect(), ox = gr.left - o.left, oy = gr.top - o.top, ch = { x: [], y: [] };
        var px = trackPos(null, grid, "x"), py = trackPos(null, grid, "y");
        M.X.ix.gut.concat(M.X.ix.side).forEach(function (i) { ch.x.push(ox + (px[i][0] + px[i][1]) / 2); });
        M.Y.ix.gut.forEach(function (i) { ch.y.push(oy + (py[i][0] + py[i][1]) / 2); });
        return ch;
      }
    };
    var plans = {};
    function relayout(w) {
      if (!plans.n) { plans.n = plan("n"); plans.t = plan("t"); plans.l = plan("l"); }
      function eff(Q) { return Q.min > w ? 0 : MINC * (w - (Q.X.min - Q.X.ix.csum)) / Q.X.ix.csum; }
      var en = eff(plans.n), et = eff(plans.t), P;
      if (en >= 165) P = plans.n;
      else if (en || et) P = et > en * 1.15 ? plans.t : plans.n;
      else P = plans.l;
      var scrolling = P.min > w;
      blk.classList.toggle("dg-is-scroll", scrolling);
      canvas.style.minWidth = scrolling ? P.min + "px" : "";
      if (M !== P) apply(P);
    }
    var widened = false, gapUndo = [];
    ctx.layouts.push({ el: blk, fit: function (w) { widened = false; M = null; gapUndo.splice(0).reverse().forEach(function (u) { u[0].style.marginTop = u[1]; }); relayout(w); }, route: function () {
      var c = routeAll(Lr);
      if (c.length && !widened && M) {
        widened = true;
        var cols = M.X.t.slice(), rows = M.Y.t.slice();
        var gaps = { x: M.X.ix.gut.concat(M.X.ix.side), y: M.Y.ix.gut };
        if (widenFor(grid, canvas, c, cols, rows, function (ax, i) { return /^\d+(\.\d+)?px$/.test((ax === "x" ? cols : rows)[i]); })) c = routeAll(Lr);
        if (c.length && openGap(canvas, c, gapUndo)) routeAll(Lr);
      }
    } });
    return blk;
  }

  /* ------------------------------------------------------------------ entry */
  var KINDS = { compare: compareEl, steps: stepsEl, tiles: tilesEl, lanes: lanesEl, graph: graphEl, states: statesEl, columns: columnsEl, timeline: timelineEl, matrix: matrixEl, note: noteEl, legend: legendEl };

  function observe(fig, ctx) {
    var all = ctx.resizers.concat(ctx.layouts);
    if (!all.length) return;
    function run(force) {
      ctx.resizers.forEach(function (r) { var w = r.el.clientWidth; if (w) r.fit(w); });
      ctx.layouts.forEach(function (L) {
        var w = L.el.clientWidth, h = L.el.clientHeight;
        if (!w) return;
        if (force || w !== L.w) { L.w = w; L.fit(w); }
        L.route();
        L.h = L.el.clientHeight;
      });
    }
    var raf = 0;
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () {
        if (raf) return;
        raf = requestAnimationFrame(function () { raf = 0; run(false); });
      });
      all.forEach(function (x) { ro.observe(x.el); });
    } else {
      addEventListener("resize", function () { run(false); });
      setTimeout(function () { run(true); }, 0);
    }
    live.push(function () { run(true); });
  }
  function rerunAll() { live.forEach(function (f) { try { f(); } catch (e) { if (window.console) console.error(e); } }); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(rerunAll);
  addEventListener("load", rerunAll);

  window.DIAGRAM_RENDER = function (d, opts) {
    opts = opts || {};
    injectCSS();
    var ctx = { d: d, pub: opts.public !== false, legend: {}, about: {}, used: [], resizers: [], layouts: [] };
    (d.blocks || []).forEach(function (b) {
      if (b.kind === "legend") (b.items || []).forEach(function (it) { if (!ctx.legend[it.role]) ctx.legend[it.role] = it.label; });
      if (b.kind === "note" && b.about) (ctx.about[b.about] = ctx.about[b.about] || []).push(b);
    });
    var fig = el("figure", "dg dg-" + String(d.type || "diagram").replace(/[^a-z0-9-]/gi, ""), null, { "data-id": d.id, "aria-label": d.title || d.id, id: opts.anchor ? d.id : null });
    if (opts.title !== false && (d.title || d.subtitle)) {
      var cap = el("figcaption", "dg-cap");
      if (d.title) cap.appendChild(addText(el("p", "dg-title"), pick(d, "title", ctx)));
      if (d.subtitle) cap.appendChild(addText(el("p", "dg-sub"), pick(d, "subtitle", ctx)));
      fig.appendChild(cap);
    }
    var body = el("div", "dg-body");
    (d.blocks || []).forEach(function (b) {
      if (b.kind === "note" && b.about) return;
      var f = KINDS[b.kind];
      if (!f) return;
      var e = f(b, ctx);
      if (e) body.appendChild(e);
    });
    /* notes about a box that is not drawn anywhere still appear */
    Object.keys(ctx.about).forEach(function (k) { ctx.about[k].forEach(function (nb) { if (ctx.used.indexOf(nb) < 0) body.appendChild(noteEl(nb, ctx)); }); });
    fig.appendChild(body);
    observe(fig, ctx);
    return fig;
  };
})();
