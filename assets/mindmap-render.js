/* ============================================================================
 * EDUMASTER UNIVERSAL MINDMAP & CONCEPT FLOWCHART ENGINE V1.0 (ES5 / iOS 12)
 * Hỗ trợ: Lưu đồ phân nhánh & hội tụ đa môn (Toán, Lý, Hóa, Sinh, Anh, Văn, Sử, Địa)
 *         + Mini-Shape Hình học SVG chuẩn SGK + Đường nối Bézier tự căn tọa độ
 *         + Xem toàn màn hình & In trang A4 ngang sắc nét
 * ============================================================================ */
(function (window, document) {
  'use strict';

  if (window.EduMindmap) return;

  var STORE = {};
  var SEQ = 0;
  var STYLE_ID = 'edu-mindmap-style-v1';
  var MODAL_ID = 'edu-mindmap-zoom-modal';
  var RESIZE_BOUND = false;

  function esc(s) {
    if (s === null || s === undefined) return '';
    return String(s).replace(/[&<>'"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c];
    });
  }

  function formatInline(s) {
    var safe = esc(s);
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return safe;
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = ''
      + '.emm-card{background:#faf8f2;border:1.5px solid #e5dec9;border-radius:18px;padding:16px 16px 14px;margin:10px 0;color:#1e293b;box-shadow:0 4px 16px rgba(15,23,42,0.06);position:relative;overflow:hidden;font-family:inherit;}'
      + '.emm-toolbar{display:flex;align-items:center;justify-content:flex-end;margin-bottom:6px;}'
      + '.emm-toolbar .emm-btn{margin-left:6px;}'
      + '.emm-btn{border:1px solid #cbd5e1;background:#ffffff;color:#334155;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;cursor:pointer;line-height:1.3;transition:background .15s;}'
      + '.emm-btn:hover{background:#f1f5f9;border-color:#94a3b8;}'
      + '.emm-head{text-align:center;margin-bottom:12px;padding:0 6px;}'
      + '.emm-title{font-size:16px;font-weight:900;letter-spacing:0.3px;color:#0f172a;text-transform:uppercase;line-height:1.3;margin:0;}'
      + '.emm-sub{font-size:12px;font-weight:600;color:#475569;margin:3px 0 0;line-height:1.35;}'
      + '.emm-scroll{width:100%;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;padding:6px 2px 10px;}'
      + '.emm-stage{position:relative;display:flex;align-items:center;justify-content:space-between;min-width:680px;padding:12px 10px;box-sizing:border-box;}'
      + '.emm-svg-layer{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:1;overflow:visible;}'
      + '.emm-labels-layer{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:3;}'
      + '.emm-col{position:relative;z-index:2;display:flex;flex-direction:column;justify-content:center;align-items:center;flex:0 0 auto;}'
      + '.emm-col .emm-node{margin:13px 0;}'
      + '.emm-node{background:#ffffff;border:2px solid #64748b;border-radius:14px;padding:9px 11px 8px;width:124px;box-sizing:border-box;text-align:center;box-shadow:0 3px 10px rgba(15,23,42,0.07);position:relative;}'
      + '.emm-node-blue{border-color:#1e3a8a;box-shadow:0 4px 12px rgba(30,58,138,0.14);}'
      + '.emm-node-emerald{border-color:#047857;}'
      + '.emm-node-rose{border-color:#e11d48;}'
      + '.emm-node-purple{border-color:#7c3aed;}'
      + '.emm-node-amber{border-color:#d97706;}'
      + '.emm-node-gold{background:linear-gradient(180deg,#fef9c3 0%,#fde68a 100%);border:2.5px solid #ca8a04;box-shadow:0 6px 16px rgba(202,138,4,0.22);}'
      + '.emm-crown{position:absolute;top:-11px;right:-9px;width:24px;height:24px;border-radius:999px;background:#f59e0b;border:2px solid #ffffff;color:#fff;font-size:12px;line-height:20px;text-align:center;box-shadow:0 2px 6px rgba(0,0,0,0.18);}'
      + '.emm-shape{width:84px;height:52px;margin:0 auto 5px;display:block;}'
      + '.emm-badge{display:inline-block;font-size:18px;line-height:1.1;margin-bottom:4px;}'
      + '.emm-node-label{font-size:11.5px;font-weight:900;color:#0f172a;text-transform:uppercase;line-height:1.25;word-wrap:break-word;}'
      + '.emm-node-sub{font-size:10px;font-weight:600;color:#475569;margin-top:3px;line-height:1.25;}'
      + '.emm-edge-box{position:absolute;transform:translate(-50%,-50%);background:rgba(250,248,242,0.96);border:1px solid #dfd7c2;border-radius:9px;padding:4px 7px;max-width:162px;min-width:82px;text-align:center;font-size:10px;line-height:1.28;color:#1e293b;font-weight:600;box-shadow:0 2px 6px rgba(15,23,42,0.05);pointer-events:auto;}'
      + '.emm-edge-line{display:block;margin:1px 0;}'
      + '.emm-or-pill{display:inline-block;background:#e2e8f0;color:#334155;font-weight:900;font-size:9px;padding:0 5px;border-radius:999px;margin:1px 0;letter-spacing:0.4px;}'
      + '.emm-notes{display:flex;flex-wrap:wrap;margin:10px -5px 0 -5px;}'
      + '.emm-note{flex:1 1 240px;margin:5px;border-radius:12px;padding:10px 12px;font-size:11.5px;line-height:1.45;border:1.5px solid #cbd5e1;}'
      + '.emm-note-tip{background:#e8f4f8;border-color:#93c5fd;color:#0f172a;}'
      + '.emm-note-warn{background:#fef9e7;border-color:#fcd34d;color:#0f172a;}'
      + '.emm-note-title{font-weight:900;font-size:12px;text-transform:uppercase;margin-bottom:4px;display:flex;align-items:center;}'
      + '.emm-note-title span:first-child{margin-right:5px;}'
      + '.emm-note-item{margin:2px 0;}'
      + '.emm-inline-arrow{display:inline-block;background:#eff6ff;border:1px solid #bfdbfe;color:#1d4ed8;font-weight:700;font-size:11.5px;padding:1px 8px;border-radius:999px;margin:2px 3px;vertical-align:middle;line-height:1.4;}'
      + '#' + MODAL_ID + '{position:fixed;top:0;right:0;bottom:0;left:0;background:rgba(15,23,42,0.82);z-index:10050;display:none;align-items:center;justify-content:center;padding:14px;}'
      + '#' + MODAL_ID + '.emm-open{display:flex;}'
      + '.emm-modal-box{background:#faf8f2;border-radius:20px;width:96%;max-width:1180px;max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,0.35);border:2px solid #e5dec9;}'
      + '.emm-modal-bar{display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#0f172a;color:#fff;}'
      + '.emm-modal-body{padding:16px;overflow:auto;flex:1;-webkit-overflow-scrolling:touch;}'
      + '.emm-modal-body .emm-stage{min-width:960px;padding:18px 16px;}'
      + '.emm-modal-body .emm-node{width:142px;padding:11px 12px 10px;}'
      + '.emm-modal-body .emm-edge-box{max-width:190px;font-size:10.8px;}';

    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.type = 'text/css';
    st.appendChild(document.createTextNode(css));
    document.head.appendChild(st);
  }

  // Thư viện Mini-Shape hình học chuẩn SGK (viewBox 0 0 100 62)
  function getMiniShapeSvg(shape, strokeCol) {
    var col = strokeCol || '#1e293b';
    var sub = '#64748b';
    var s = String(shape || '').toLowerCase().trim();
    var inner = '';

    if (s === 'quad' || s === 'tu_giac') {
      inner = '<polygon points="18,48 30,14 76,18 86,50" fill="#f8fafc" stroke="' + col + '" stroke-width="2.4"/>';
    } else if (s === 'trapezoid' || s === 'hinh_thang') {
      inner = '<polygon points="16,50 32,14 68,14 84,50" fill="#f8fafc" stroke="' + col + '" stroke-width="2.4"/>';
    } else if (s === 'right_trapezoid' || s === 'hinh_thang_vuong') {
      inner = '<polygon points="22,50 22,14 66,14 84,50" fill="#f8fafc" stroke="' + col + '" stroke-width="2.4"/>'
        + '<polyline points="22,22 30,22 30,14" fill="none" stroke="' + sub + '" stroke-width="1.6"/>'
        + '<polyline points="22,42 30,42 30,50" fill="none" stroke="' + sub + '" stroke-width="1.6"/>';
    } else if (s === 'iso_trapezoid' || s === 'hinh_thang_can') {
      inner = '<polygon points="16,50 32,14 68,14 84,50" fill="#f8fafc" stroke="' + col + '" stroke-width="2.4"/>'
        + '<line x1="21" y1="31" x2="28" y2="34" stroke="' + col + '" stroke-width="1.8"/>'
        + '<line x1="79" y1="31" x2="72" y2="34" stroke="' + col + '" stroke-width="1.8"/>'
        + '<path d="M 24,50 A 8,8 0 0 0 19,43" fill="none" stroke="' + sub + '" stroke-width="1.6"/>'
        + '<path d="M 76,50 A 8,8 0 0 1 81,43" fill="none" stroke="' + sub + '" stroke-width="1.6"/>';
    } else if (s === 'parallelogram' || s === 'hbh' || s === 'hinh_binh_hanh') {
      inner = '<polygon points="14,50 30,14 86,14 70,50" fill="#eff6ff" stroke="' + col + '" stroke-width="2.5"/>'
        + '<line x1="14" y1="50" x2="86" y2="14" stroke="' + sub + '" stroke-width="1.3"/>'
        + '<line x1="30" y1="14" x2="70" y2="50" stroke="' + sub + '" stroke-width="1.3"/>';
    } else if (s === 'rectangle' || s === 'hcn' || s === 'hinh_chu_nhat') {
      inner = '<rect x="16" y="13" width="68" height="38" fill="#f8fafc" stroke="' + col + '" stroke-width="2.4"/>'
        + '<line x1="16" y1="13" x2="84" y2="51" stroke="' + sub + '" stroke-width="1.3"/>'
        + '<line x1="84" y1="13" x2="16" y2="51" stroke="' + sub + '" stroke-width="1.3"/>'
        + '<polyline points="16,21 24,21 24,13" fill="none" stroke="' + col + '" stroke-width="1.6"/>';
    } else if (s === 'rhombus' || s === 'hinh_thoi') {
      inner = '<polygon points="50,9 86,32 50,55 14,32" fill="#fff1f2" stroke="' + col + '" stroke-width="2.4"/>'
        + '<line x1="50" y1="9" x2="50" y2="55" stroke="' + sub + '" stroke-width="1.3"/>'
        + '<line x1="14" y1="32" x2="86" y2="32" stroke="' + sub + '" stroke-width="1.3"/>'
        + '<polyline points="50,26 56,26 56,32" fill="none" stroke="' + col + '" stroke-width="1.5"/>';
    } else if (s === 'square' || s === 'hinh_vuong') {
      inner = '<rect x="27" y="9" width="46" height="46" fill="#fefce8" stroke="' + col + '" stroke-width="2.5"/>'
        + '<line x1="27" y1="9" x2="73" y2="55" stroke="' + sub + '" stroke-width="1.3"/>'
        + '<line x1="73" y1="9" x2="27" y2="55" stroke="' + sub + '" stroke-width="1.3"/>'
        + '<polyline points="27,16 34,16 34,9" fill="none" stroke="' + col + '" stroke-width="1.5"/>'
        + '<line x1="50" y1="6" x2="50" y2="12" stroke="' + col + '" stroke-width="1.6"/>'
        + '<line x1="50" y1="52" x2="50" y2="58" stroke="' + col + '" stroke-width="1.6"/>'
        + '<line x1="24" y1="32" x2="30" y2="32" stroke="' + col + '" stroke-width="1.6"/>'
        + '<line x1="70" y1="32" x2="76" y2="32" stroke="' + col + '" stroke-width="1.6"/>';
    } else if (s === 'triangle' || s === 'tam_giac') {
      inner = '<polygon points="18,52 44,11 84,52" fill="#f8fafc" stroke="' + col + '" stroke-width="2.4"/>';
    } else if (s === 'right_triangle' || s === 'tam_giac_vuong') {
      inner = '<polygon points="22,52 22,12 80,52" fill="#f8fafc" stroke="' + col + '" stroke-width="2.4"/>'
        + '<polyline points="22,44 30,44 30,52" fill="none" stroke="' + col + '" stroke-width="1.6"/>';
    } else if (s === 'iso_triangle' || s === 'tam_giac_can') {
      inner = '<polygon points="22,52 50,10 78,52" fill="#f8fafc" stroke="' + col + '" stroke-width="2.4"/>'
        + '<line x1="33" y1="30" x2="39" y2="33" stroke="' + col + '" stroke-width="1.8"/>'
        + '<line x1="67" y1="30" x2="61" y2="33" stroke="' + col + '" stroke-width="1.8"/>';
    } else if (s === 'equi_triangle' || s === 'tam_giac_deu') {
      inner = '<polygon points="22,52 50,10 78,52" fill="#fefce8" stroke="' + col + '" stroke-width="2.4"/>'
        + '<line x1="33" y1="30" x2="39" y2="33" stroke="' + col + '" stroke-width="1.8"/>'
        + '<line x1="67" y1="30" x2="61" y2="33" stroke="' + col + '" stroke-width="1.8"/>'
        + '<line x1="50" y1="49" x2="50" y2="55" stroke="' + col + '" stroke-width="1.8"/>';
    } else if (s === 'circle' || s === 'duong_tron') {
      inner = '<circle cx="50" cy="31" r="21" fill="#f8fafc" stroke="' + col + '" stroke-width="2.4"/>'
        + '<circle cx="50" cy="31" r="2" fill="' + col + '"/>';
    }

    if (!inner) return '';
    return '<svg class="emm-shape" viewBox="0 0 100 62" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function normalizeSpec(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var nodes = Array.isArray(raw.nodes) ? raw.nodes : [];
    if (nodes.length === 0) return null;

    var edges = Array.isArray(raw.edges) ? raw.edges : [];
    var notes = Array.isArray(raw.notes) ? raw.notes : [];

    // Tự suy luận cột (BFS) nếu AI quên truyền thuộc tính col
    var nodeMap = {};
    var hasExplicitCol = false;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (!n || !n.id) continue;
      nodeMap[n.id] = n;
      if (typeof n.col === 'number' && n.col >= 1) hasExplicitCol = true;
    }

    if (!hasExplicitCol) {
      var inDeg = {};
      for (var k = 0; k < nodes.length; k++) {
        if (nodes[k] && nodes[k].id) inDeg[nodes[k].id] = 0;
      }
      for (var e = 0; e < edges.length; e++) {
        var ed = edges[e];
        if (ed && ed.to && inDeg[ed.to] !== undefined) inDeg[ed.to]++;
      }
      var colAssign = {};
      var queue = [];
      for (var q = 0; q < nodes.length; q++) {
        var nid = nodes[q] && nodes[q].id;
        if (nid && inDeg[nid] === 0) {
          colAssign[nid] = 1;
          queue.push(nid);
        }
      }
      if (queue.length === 0 && nodes[0] && nodes[0].id) {
        colAssign[nodes[0].id] = 1;
        queue.push(nodes[0].id);
      }
      var guard = 0;
      while (queue.length > 0 && guard < 80) {
        guard++;
        var cur = queue.shift();
        var curCol = colAssign[cur] || 1;
        for (var j = 0; j < edges.length; j++) {
          if (edges[j] && edges[j].from === cur && edges[j].to) {
            var nxt = edges[j].to;
            var candCol = Math.min(6, curCol + 1);
            if (!colAssign[nxt] || colAssign[nxt] < candCol) {
              colAssign[nxt] = candCol;
              queue.push(nxt);
            }
          }
        }
      }
      for (var m = 0; m < nodes.length; m++) {
        var nd = nodes[m];
        if (nd && nd.id) nd.col = colAssign[nd.id] || 1;
      }
    }

    return {
      title: String(raw.title || 'SƠ ĐỒ TƯ DUY HỆ THỐNG').trim(),
      subtitle: String(raw.subtitle || '').trim(),
      nodes: nodes,
      edges: edges,
      notes: notes
    };
  }

  function parseJsonLoose(rawStr) {
    if (!rawStr) return null;
    var s = String(rawStr).trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    var first = s.indexOf('{');
    var last = s.lastIndexOf('}');
    if (first === -1 || last === -1 || last <= first) return null;
    s = s.slice(first, last + 1);
    try {
      return JSON.parse(s);
    } catch (e1) {
      try {
        var fixed = s
          .replace(/,\s*([}\]])/g, '$1')
          .replace(/[\u201C\u201D]/g, '"');
        return JSON.parse(fixed);
      } catch (e2) {
        return null;
      }
    }
  }

  function getColorMeta(node) {
    if (node.highlight) {
      return { cls: 'emm-node-gold', stroke: '#854d0e', edge: '#d97706' };
    }
    var c = String(node.color || '').toLowerCase();
    if (c === 'blue') return { cls: 'emm-node-blue', stroke: '#1e3a8a', edge: '#3b82f6' };
    if (c === 'emerald' || c === 'green') return { cls: 'emm-node-emerald', stroke: '#065f46', edge: '#10b981' };
    if (c === 'rose' || c === 'red') return { cls: 'emm-node-rose', stroke: '#be123c', edge: '#f43f5e' };
    if (c === 'purple') return { cls: 'emm-node-purple', stroke: '#6d28d9', edge: '#8b5cf6' };
    if (c === 'amber' || c === 'gold') return { cls: 'emm-node-amber', stroke: '#b45309', edge: '#f59e0b' };
    return { cls: '', stroke: '#334155', edge: '#64748b' };
  }

  function renderEdgeConditionHtml(cond) {
    var lines = [];
    if (Array.isArray(cond)) {
      lines = cond;
    } else if (typeof cond === 'string' && cond.trim()) {
      lines = cond.split(/\n|\s*\|\s*/);
    }
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var ln = String(lines[i] || '').trim();
      if (!ln) continue;
      if (/^(?:OR|HOẶC)$/i.test(ln)) {
        out.push('<span class="emm-or-pill">OR</span>');
      } else {
        out.push('<span class="emm-edge-line">' + formatInline(ln) + '</span>');
      }
    }
    return out.join('');
  }

  function buildStageMarkup(spec, instanceId, includeToolbar) {
    var colsMap = {};
    var colKeys = [];
    for (var i = 0; i < spec.nodes.length; i++) {
      var n = spec.nodes[i];
      if (!n || !n.id) continue;
      var c = Number(n.col) || 1;
      if (!colsMap[c]) {
        colsMap[c] = [];
        colKeys.push(c);
      }
      colsMap[c].push(n);
    }
    colKeys.sort(function (a, b) { return a - b; });

    // Tính độ rộng tối thiểu theo số cột để mũi tên & nhãn điều kiện luôn thoáng
    var minStageW = Math.max(660, colKeys.length * 225);

    var html = '<div class="emm-card" data-emm-instance="' + esc(instanceId) + '">';
    if (includeToolbar !== false) {
      html += '<div class="emm-toolbar">'
        + '<button type="button" class="emm-btn" onclick="window.EduMindmap.openZoom(\'' + esc(instanceId) + '\')">🔍 Phóng to</button>'
        + '<button type="button" class="emm-btn" onclick="window.EduMindmap.printMap(\'' + esc(instanceId) + '\')">🖨️ In sơ đồ</button>'
        + '</div>';
    }

    html += '<div class="emm-head">'
      + '<h4 class="emm-title">' + formatInline(spec.title) + '</h4>';
    if (spec.subtitle) {
      html += '<p class="emm-sub">' + formatInline(spec.subtitle) + '</p>';
    }
    html += '</div>';

    html += '<div class="emm-scroll">'
      + '<div class="emm-stage" style="min-width:' + minStageW + 'px;">'
      + '<svg class="emm-svg-layer" xmlns="http://www.w3.org/2000/svg"></svg>'
      + '<div class="emm-labels-layer"></div>';

    for (var ck = 0; ck < colKeys.length; ck++) {
      var list = colsMap[colKeys[ck]];
      html += '<div class="emm-col">';
      for (var j = 0; j < list.length; j++) {
        var nd = list[j];
        var cm = getColorMeta(nd);
        var shapeHtml = nd.shape ? getMiniShapeSvg(nd.shape, cm.stroke) : '';
        var badgeHtml = (!shapeHtml && nd.badge) ? ('<div class="emm-badge">' + esc(nd.badge) + '</div>') : '';
        var crownHtml = nd.highlight ? '<span class="emm-crown" title="Đích hội tụ">👑</span>' : '';
        var subNodeHtml = nd.sub ? ('<div class="emm-node-sub">' + formatInline(nd.sub) + '</div>') : '';

        html += '<div class="emm-node ' + cm.cls + '" data-node-id="' + esc(nd.id) + '">'
          + crownHtml
          + shapeHtml
          + badgeHtml
          + '<div class="emm-node-label">' + formatInline(nd.label || nd.id) + '</div>'
          + subNodeHtml
          + '</div>';
      }
      html += '</div>';
    }

    html += '</div></div>'; // đóng .emm-stage & .emm-scroll

    if (spec.notes && spec.notes.length > 0) {
      html += '<div class="emm-notes">';
      for (var nt = 0; nt < spec.notes.length; nt++) {
        var note = spec.notes[nt] || {};
        var isWarn = (nt % 2 === 1) || /chú ý|lưu ý|bẫy|cảnh báo/i.test(String(note.title || ''));
        var boxCls = isWarn ? 'emm-note emm-note-warn' : 'emm-note emm-note-tip';
        var icon = isWarn ? '🔍' : '💡';
        var items = Array.isArray(note.items) ? note.items : (note.text ? [note.text] : []);
        html += '<div class="' + boxCls + '">'
          + '<div class="emm-note-title"><span>' + icon + '</span><span>' + formatInline(note.title || 'Ghi nhớ') + '</span></div>';
        for (var it = 0; it < items.length; it++) {
          if (!items[it]) continue;
          html += '<div class="emm-note-item">' + formatInline(items[it]) + '</div>';
        }
        html += '</div>';
      }
      html += '</div>';
    }

    html += '</div>';
    return html;
  }

  function getRelRect(el, stage) {
    var sRect = stage.getBoundingClientRect();
    var eRect = el.getBoundingClientRect();
    return {
      left: eRect.left - sRect.left,
      top: eRect.top - sRect.top,
      width: eRect.width,
      height: eRect.height,
      right: (eRect.left - sRect.left) + eRect.width,
      bottom: (eRect.top - sRect.top) + eRect.height,
      cx: (eRect.left - sRect.left) + eRect.width / 2,
      cy: (eRect.top - sRect.top) + eRect.height / 2
    };
  }

  // Đo DOM thực tế và vẽ đường cong Bézier + hộp điều kiện cho 1 thẻ .emm-card
  function drawEdgesForCard(cardEl, spec) {
    if (!cardEl || !spec) return;
    var stage = cardEl.querySelector('.emm-stage');
    var svg = cardEl.querySelector('.emm-svg-layer');
    var labelsLayer = cardEl.querySelector('.emm-labels-layer');
    if (!stage || !svg || !labelsLayer) return;

    var w = stage.offsetWidth;
    var h = stage.offsetHeight;
    if (!w || !h) return;

    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);

    var nodeEls = stage.querySelectorAll('.emm-node');
    var rectMap = {};
    var nodeDataMap = {};
    var i;
    for (i = 0; i < spec.nodes.length; i++) {
      if (spec.nodes[i] && spec.nodes[i].id) nodeDataMap[spec.nodes[i].id] = spec.nodes[i];
    }
    for (i = 0; i < nodeEls.length; i++) {
      var nid = nodeEls[i].getAttribute('data-node-id');
      if (nid) rectMap[nid] = getRelRect(nodeEls[i], stage);
    }

    // Đếm số nhánh đi ra/đi vào mỗi node để tách điểm bám, không bị đè gốc mũi tên
    var outList = {};
    var inList = {};
    for (i = 0; i < spec.edges.length; i++) {
      var e0 = spec.edges[i];
      if (!e0 || !rectMap[e0.from] || !rectMap[e0.to]) continue;
      if (!outList[e0.from]) outList[e0.from] = [];
      if (!inList[e0.to]) inList[e0.to] = [];
      outList[e0.from].push({ idx: i, targetY: rectMap[e0.to].cy });
      inList[e0.to].push({ idx: i, sourceY: rectMap[e0.from].cy });
    }
    var k;
    for (k in outList) {
      if (Object.prototype.hasOwnProperty.call(outList, k)) {
        outList[k].sort(function (a, b) { return a.targetY - b.targetY; });
      }
    }
    for (k in inList) {
      if (Object.prototype.hasOwnProperty.call(inList, k)) {
        inList[k].sort(function (a, b) { return a.sourceY - b.sourceY; });
      }
    }

    var scopeId = String(cardEl.getAttribute('data-emm-instance') || 'x').replace(/[^a-zA-Z0-9_-]/g, '') + (cardEl.closest && cardEl.closest('#' + MODAL_ID) ? '_z' : '');
    var mSlate = 'emm-as-' + scopeId;
    var mWarm = 'emm-aw-' + scopeId;
    var mGold = 'emm-ag-' + scopeId;
    var defs = '<defs>'
      + '<marker id="' + mSlate + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748b"/></marker>'
      + '<marker id="' + mWarm + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e11d48"/></marker>'
      + '<marker id="' + mGold + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d97706"/></marker>'
      + '</defs>';

    var pathsHtml = '';
    var boxesHtml = '';
    var placedBoxes = [];

    for (i = 0; i < spec.edges.length; i++) {
      var ed = spec.edges[i];
      if (!ed || !rectMap[ed.from] || !rectMap[ed.to]) continue;
      var rA = rectMap[ed.from];
      var rB = rectMap[ed.to];

      var outs = outList[ed.from] || [];
      var outRank = 0;
      for (var o = 0; o < outs.length; o++) {
        if (outs[o].idx === i) { outRank = o; break; }
      }
      var outOffset = (outs.length > 1) ? ((outRank - (outs.length - 1) / 2) * 14) : 0;

      var ins = inList[ed.to] || [];
      var inRank = 0;
      for (var ii = 0; ii < ins.length; ii++) {
        if (ins[ii].idx === i) { inRank = ii; break; }
      }
      var inOffset = (ins.length > 1) ? ((inRank - (ins.length - 1) / 2) * 14) : 0;

      var x1 = rA.right + 2;
      var y1 = rA.cy + outOffset;
      var x2 = rB.left - 4;
      var y2 = rB.cy + inOffset;

      if (rB.left <= rA.right) {
        x1 = rA.cx;
        y1 = (rB.cy >= rA.cy) ? rA.bottom + 2 : rA.top - 2;
        x2 = rB.cx;
        y2 = (rB.cy >= rA.cy) ? rB.top - 4 : rB.bottom + 4;
      }

      var dx = Math.max(36, Math.abs(x2 - x1) * 0.46);
      var cx1 = x1 + dx;
      var cy1 = y1;
      var cx2 = x2 - dx;
      var cy2 = y2;

      var targetNode = nodeDataMap[ed.to] || {};
      var stroke = '#64748b';
      var marker = 'url(#' + mSlate + ')';
      if (targetNode.highlight) {
        stroke = '#d97706';
        marker = 'url(#' + mGold + ')';
      } else if (targetNode.color === 'rose' || ed.color === 'rose') {
        stroke = '#e11d48';
        marker = 'url(#' + mWarm + ')';
      }

      var d = 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1)
        + ' C ' + cx1.toFixed(1) + ' ' + cy1.toFixed(1)
        + ', ' + cx2.toFixed(1) + ' ' + cy2.toFixed(1)
        + ', ' + x2.toFixed(1) + ' ' + y2.toFixed(1);

      pathsHtml += '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="2" marker-end="' + marker + '"/>';

      var condSource = ed.cond || ed.label || ed.text;
      var condHtml = renderEdgeConditionHtml(condSource);
      if (condHtml) {
        // Điểm giữa đường cong Bézier tại t = 0.5
        var mx = 0.125 * x1 + 0.375 * cx1 + 0.375 * cx2 + 0.125 * x2;
        var my = 0.125 * y1 + 0.375 * cy1 + 0.375 * cy2 + 0.125 * y2;

        // Tránh đè nhau nếu 2 nhãn điều kiện có tâm quá gần
        for (var p = 0; p < placedBoxes.length; p++) {
          if (Math.abs(placedBoxes[p].x - mx) < 75 && Math.abs(placedBoxes[p].y - my) < 42) {
            my += (my >= placedBoxes[p].y) ? 28 : -28;
          }
        }
        placedBoxes.push({ x: mx, y: my });

        boxesHtml += '<div class="emm-edge-box" style="left:' + mx.toFixed(1) + 'px;top:' + my.toFixed(1) + 'px;">'
          + condHtml
          + '</div>';
      }
    }

    svg.innerHTML = defs + pathsHtml;
    labelsLayer.innerHTML = boxesHtml;
  }

  function typesetIfAvailable(root) {
    if (!root) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(root, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (e) {}
    }
  }

  function bindGlobalResize() {
    if (RESIZE_BOUND) return;
    RESIZE_BOUND = true;
    var timer = null;
    window.addEventListener('resize', function () {
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        EduMindmap.refreshAll();
      }, 160);
    });
  }

  function ensureZoomModal() {
    var m = document.getElementById(MODAL_ID);
    if (m) return m;
    m = document.createElement('div');
    m.id = MODAL_ID;
    m.innerHTML = ''
      + '<div class="emm-modal-box">'
      + '  <div class="emm-modal-bar">'
      + '    <span style="font-size:13px;font-weight:800;">🗺️ Chế độ xem rộng Sơ đồ tư duy</span>'
      + '    <div style="display:flex;align-items:center;">'
      + '      <button type="button" id="emm-modal-print-btn" class="emm-btn" style="margin-right:8px;">🖨️ In trang A4 ngang</button>'
      + '      <button type="button" id="emm-modal-close-btn" class="emm-btn" style="background:#ef4444;color:#fff;border-color:#ef4444;">✕ Đóng</button>'
      + '    </div>'
      + '  </div>'
      + '  <div class="emm-modal-body" id="emm-modal-stage-host"></div>'
      + '</div>';
    document.body.appendChild(m);

    m.addEventListener('click', function (e) {
      if (e.target === m) m.classList.remove('emm-open');
    });
    var closeBtn = document.getElementById('emm-modal-close-btn');
    if (closeBtn) {
      closeBtn.onclick = function () { m.classList.remove('emm-open'); };
    }
    return m;
  }

  var EduMindmap = {
    extractBlocks: function (rawText, storeArr) {
      if (!rawText || !/\[MINDMAP\s*\]/i.test(rawText)) return rawText;
      injectStyles();
      bindGlobalResize();
      return String(rawText).replace(/\[MINDMAP\]([\s\S]*?)\[\/MINDMAP\]/gi, function (_, jsonPart) {
        var parsed = parseJsonLoose(jsonPart);
        var spec = normalizeSpec(parsed);
        if (!spec) return '';
        SEQ++;
        var id = 'emm_' + Date.now() + '_' + SEQ;
        STORE[id] = spec;
        var html = buildStageMarkup(spec, id, true);
        if (Array.isArray(storeArr)) {
          var idx = storeArr.length;
          storeArr.push(html);
          return '\n\n@@MINDMAP_' + idx + '@@\n\n';
        }
        return html;
      });
    },

    renderFromSpec: function (rawObj) {
      injectStyles();
      bindGlobalResize();
      var spec = normalizeSpec(rawObj);
      if (!spec) return '';
      SEQ++;
      var id = 'emm_' + Date.now() + '_' + SEQ;
      STORE[id] = spec;
      return buildStageMarkup(spec, id, true);
    },

    mountAll: function (container) {
      var root = container || document;
      var cards = root.querySelectorAll('.emm-card[data-emm-instance]');
      for (var i = 0; i < cards.length; i++) {
        (function (card) {
          var id = card.getAttribute('data-emm-instance');
          var spec = STORE[id];
          if (!spec) return;
          typesetIfAvailable(card);
          setTimeout(function () { drawEdgesForCard(card, spec); }, 40);
          setTimeout(function () { drawEdgesForCard(card, spec); }, 260);
        })(cards[i]);
      }
    },

    refreshAll: function () {
      var cards = document.querySelectorAll('.emm-card[data-emm-instance]');
      for (var i = 0; i < cards.length; i++) {
        var id = cards[i].getAttribute('data-emm-instance');
        if (STORE[id]) drawEdgesForCard(cards[i], STORE[id]);
      }
    },

    openZoom: function (instanceId) {
      var spec = STORE[instanceId];
      if (!spec) return;
      injectStyles();
      var modal = ensureZoomModal();
      var host = document.getElementById('emm-modal-stage-host');
      var printBtn = document.getElementById('emm-modal-print-btn');
      if (!host) return;
      host.innerHTML = buildStageMarkup(spec, instanceId, false);
      if (printBtn) {
        printBtn.onclick = function () { EduMindmap.printMap(instanceId); };
      }
      modal.classList.add('emm-open');
      var card = host.querySelector('.emm-card');
      typesetIfAvailable(card);
      setTimeout(function () { drawEdgesForCard(card, spec); }, 50);
      setTimeout(function () { drawEdgesForCard(card, spec); }, 250);
    },

    printMap: function (instanceId) {
      var spec = STORE[instanceId];
      if (!spec) return;
      var styleEl = document.getElementById(STYLE_ID);
      var cssText = styleEl ? styleEl.innerHTML : '';

      // Ưu tiên lấy bản đã vẽ sẵn SVG đường nối trên màn hình
      var liveCard = document.querySelector('#emm-modal-stage-host .emm-card[data-emm-instance="' + instanceId + '"]')
        || document.querySelector('.emm-card[data-emm-instance="' + instanceId + '"]');
      if (!liveCard) return;

      var clone = liveCard.cloneNode(true);
      var tb = clone.querySelector('.emm-toolbar');
      if (tb && tb.parentNode) tb.parentNode.removeChild(tb);

      var w = window.open('', '_blank');
      if (!w) return;
      w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>' + esc(spec.title) + '</title>'
        + '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">'
        + '<style>@page{size:A4 landscape;margin:10mm;}body{margin:0;padding:8px;background:#fff;font-family:system-ui,-apple-system,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;}'
        + cssText
        + '.emm-scroll{overflow:visible!important;}.emm-card{box-shadow:none;margin:0;}</style></head><body>'
        + clone.outerHTML
        + '<script>window.onload=function(){setTimeout(function(){window.print();},250);};<\/script>'
        + '</body></html>');
      w.document.close();
    }
  };

  window.EduMindmap = EduMindmap;
})(window, document);
