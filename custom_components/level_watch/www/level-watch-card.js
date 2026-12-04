/* Level Watch card: water gauge or tank with thresholds, trend and forecast.
 *
 * Reads everything from the Level Watch "level" sensor; any other entity of
 * the same Level Watch device works too and is resolved to that sensor.
 */

const CARD_VERSION = "0.13.0";
const STYLES = ["forecast", "classic", "ring", "compact"];
const NORMAL_WATER = "#2b8fd6";
const NORMAL_SALT = "#9aa8b6";
const FILLS = ["auto", "water", "granules"];

const TEXT = {
  de: {
    rising: "steigend", falling: "fallend", stable: "stabil", unknown: "Tendenz offen",
    normal: "Normal", next: "Nächste Schwelle", in: "in", reached: "erreicht", level_now: "Pegel",
    left: "Reicht noch", per_day: "pro Tag", full_in: "Voll in", of: "von",
    range_from: "Reichweite ab", range_soon: "Reichweite folgt bald", no_use: "Noch kein Verbrauch erkannt",
    to_threshold: "bis", no_thr_short: "Keine Schwellen angelegt",
    min: "Min", max: "Max", change: "24 h", stale: "Daten veraltet",
    unavailable: "Sensor nicht verfügbar", no_data: "Noch keine Daten",
    not_found: "Entität nicht gefunden", not_level_watch: "Keine Level-Watch-Entität",
    day: "Tag", days: "Tage", days_in: "Tagen", h: "h", min_u: "min", history: "Verlauf",
    entity: "Entität", title: "Titel", mode: "Darstellung", history_hours: "Verlauf (Stunden)", show_history: "Verlauf anzeigen",
    smooth: "Verlauf glätten",
    mode_auto: "Automatisch", mode_water: "Wasserpegel", mode_tank: "Tank",
    fill: "Füllung", fill_auto: "Automatisch (Körner bei kg, sonst Wasser)", fill_water: "Wasser",
    fill_granules: "Körnig (z. B. Salz)", color: "Farbe im Normalzustand",
    g_ha: "Home Assistant", g_app: "Companion App", g_entity: "Benachrichtigungs-Entitäten",
    g_service: "Weitere Dienste", t_persistent: "Meldung in Home Assistant", t_search: "Ziel suchen …",
    t_none: "Noch kein Ziel gewählt", t_nomatch: "Kein Ziel passt zur Suche.", t_remove: "Entfernen",
    t_test: "Test senden", t_testing: "Sendet …", t_sent1: "Testmeldung an 1 Ziel gesendet",
    t_sentn: "Testmeldung an {n} Ziele gesendet", t_failed: "Fehlgeschlagen", t_pick: "Wähle zuerst ein Ziel.",
    t_test_hint: "Schickt den Meldungstext mit dem aktuellen Pegel, auch ungespeichert. Sonst ändert sich nichts.",
    style: "Stil", style_forecast: "Prognose", style_classic: "Klassisch (Pegellatte / Tank)",
    style_ring: "Ring", style_compact: "Kompakt", forecast_hours: "Prognose (Stunden)",
    now: "jetzt", expected: "voraussichtlich", today: "heute", tomorrow: "morgen",
    until: "bis", refilled: "Getankt", in_short: "in", forecast_tip: "Prognose",
    edit_thresholds: "Schwellen bearbeiten", add_threshold: "Schwelle hinzufügen",
    save: "Speichern", cancel: "Abbrechen", saving: "Speichert …", delete: "Löschen",
    f_name: "Name", f_value: "Wert", f_above: "steigt auf/über", f_below: "fällt auf/unter",
    f_hysteresis: "Hysterese", f_notify: "Meldung senden", f_targets: "Melden über",
    f_critical: "Kritisch (Companion App, klingelt auch lautlos)", f_clear: "Entwarnung senden",
    f_repeat: "Wiederholen alle (min, 0 = einmal)", f_message: "Eigener Meldungstext",
    f_message_hint: "Leer für den Standardtext. Platzhalter: {name} {threshold} {value} {level} {trend} {rate}",
    more: "Meldung und mehr", no_thresholds: "Noch keine Schwellen. Leg die erste an.",
    new_threshold: "Neue Schwelle", err_name: "Jede Schwelle braucht einen Namen.",
    err_value: "Jede Schwelle braucht einen Wert.", err_targets: "Wähle für jede Schwelle mit Meldung mindestens ein Ziel.",
    err_save: "Speichern fehlgeschlagen", no_targets: "Keine Meldewege gefunden.", preview: "Vorschau",
  },
  en: {
    rising: "rising", falling: "falling", stable: "stable", unknown: "trend pending",
    normal: "Normal", next: "Next threshold", in: "in", reached: "reached", level_now: "Level",
    left: "Lasts", per_day: "per day", full_in: "Full in", of: "of",
    range_from: "Range from", range_soon: "Range follows soon", no_use: "No consumption seen yet",
    to_threshold: "to", no_thr_short: "No thresholds yet",
    min: "Min", max: "Max", change: "24 h", stale: "Data stale",
    unavailable: "Sensor unavailable", no_data: "No data yet",
    not_found: "Entity not found", not_level_watch: "Not a Level Watch entity",
    day: "day", days: "days", days_in: "days", h: "h", min_u: "min", history: "History",
    entity: "Entity", title: "Title", mode: "Display", history_hours: "History (hours)", show_history: "Show history",
    smooth: "Smooth history",
    mode_auto: "Automatic", mode_water: "Water level", mode_tank: "Tank",
    fill: "Fill", fill_auto: "Automatic (granules for kg, water otherwise)", fill_water: "Water",
    fill_granules: "Granules (e.g. salt)", color: "Colour when normal",
    g_ha: "Home Assistant", g_app: "Companion app", g_entity: "Notify entities",
    g_service: "Other services", t_persistent: "Notification in Home Assistant", t_search: "Search targets …",
    t_none: "No target chosen yet", t_nomatch: "No target matches the search.", t_remove: "Remove",
    t_test: "Send test", t_testing: "Sending …", t_sent1: "Test sent to 1 target",
    t_sentn: "Test sent to {n} targets", t_failed: "Failed", t_pick: "Choose a target first.",
    t_test_hint: "Sends the message with the current level, even before saving. Nothing else changes.",
    style: "Style", style_forecast: "Forecast", style_classic: "Classic (gauge / tank)",
    style_ring: "Ring", style_compact: "Compact", forecast_hours: "Forecast (hours)",
    now: "now", expected: "expected", today: "today", tomorrow: "tomorrow",
    until: "until", refilled: "Refilled", in_short: "in", forecast_tip: "Forecast",
    edit_thresholds: "Edit thresholds", add_threshold: "Add threshold",
    save: "Save", cancel: "Cancel", saving: "Saving …", delete: "Delete",
    f_name: "Name", f_value: "Value", f_above: "rises to/above", f_below: "falls to/below",
    f_hysteresis: "Hysteresis", f_notify: "Send notification", f_targets: "Notify via",
    f_critical: "Critical (Companion app, sounds even when silent)", f_clear: "Send all-clear",
    f_repeat: "Repeat every (min, 0 = once)", f_message: "Custom message",
    f_message_hint: "Empty for the default text. Placeholders: {name} {threshold} {value} {level} {trend} {rate}",
    more: "Notification and more", no_thresholds: "No thresholds yet. Add the first one.",
    new_threshold: "New threshold", err_name: "Every threshold needs a name.",
    err_value: "Every threshold needs a value.", err_targets: "Choose at least one target for every threshold that notifies.",
    err_save: "Saving failed", no_targets: "No notify targets found.", preview: "Preview",
  },
};

const ICON = {
  pencil: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z",
  trash: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",
  chevron: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
  plus: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",
  close: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  bell: "M21,19V20H3V19L5,17V11C5,7.9 7.03,5.17 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V17L21,19M14,21A2,2 0 0,1 12,23A2,2 0 0,1 10,21",
};

const icon = (name, cls = "") => `<svg class="mdi ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[name]}"/></svg>`;

const toHex = (rgb) => `#${(rgb || [245, 124, 0]).map((v) => Number(v).toString(16).padStart(2, "0")).join("")}`;
const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

const TREND_ICON = {
  rising: "M4 18 L11 11 L14 14 L20 8 M15 8 H20 V13",
  falling: "M4 6 L11 13 L14 10 L20 16 M15 16 H20 V11",
  stable: "M4 12 H19 M15 8 L19 12 L15 16",
};

function lang(hass) {
  const l = (hass && (hass.locale?.language || hass.language)) || "en";
  return l.startsWith("de") ? "de" : "en";
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

function isLevelState(state) {
  return Boolean(state && state.attributes && "source_entity" in state.attributes
    && "thresholds" in state.attributes);
}

/** Find the Level Watch level sensor for any entity of the same device. */
function resolveLevelEntity(hass, entityId) {
  const state = hass.states[entityId];
  if (isLevelState(state)) return entityId;
  const device = hass.entities?.[entityId]?.device_id;
  if (!device) return null;
  for (const [id, entry] of Object.entries(hass.entities)) {
    if (entry.device_id === device && isLevelState(hass.states[id])) return id;
  }
  return null;
}

class LevelWatchCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    // The card body is rebuilt on every update; the editor dialog lives beside
    // it so a new sensor value does not close or reset it.
    this.shadowRoot.innerHTML = `${STYLE}${EDITOR_STYLE}<div id="card"></div><dialog id="editor"></dialog>`;
    this._cardEl = this.shadowRoot.getElementById("card");
    this._dialog = this.shadowRoot.getElementById("editor");
    this._editor = null;
    this._bindEditor();
    this._history = null;
    this._historyFetched = 0;
    this._renderKey = "";
  }

  static getStubConfig(hass) {
    const id = Object.keys(hass.states).find((e) => isLevelState(hass.states[e]));
    return { entity: id || "" };
  }

  static getConfigForm() {
    const t = TEXT[document.documentElement.lang?.startsWith("de") ? "de" : "en"];
    return {
      schema: [
        { name: "entity", required: true, selector: { entity: { filter: { integration: "level_watch" } } } },
        { name: "title", selector: { text: {} } },
        {
          name: "style",
          selector: { select: { mode: "dropdown", options: STYLES.map((v) => ({ value: v, label: t[`style_${v}`] })) } },
        },
        {
          name: "mode",
          selector: { select: { mode: "dropdown", options: ["auto", "water", "tank"].map((v) => ({ value: v, label: t[`mode_${v}`] })) } },
        },
        { name: "show_history", selector: { boolean: {} } },
        { name: "smooth", selector: { boolean: {} } },
        { name: "history_hours", selector: { number: { min: 1, max: 168, mode: "box" } } },
        { name: "forecast_hours", selector: { number: { min: 1, max: 168, mode: "box" } } },
        {
          name: "fill",
          selector: { select: { mode: "dropdown", options: FILLS.map((v) => ({ value: v, label: t[`fill_${v}`] })) } },
        },
        { name: "color", selector: { color_rgb: {} } },
      ],
      computeLabel: (schema) => t[schema.name] || schema.name,
    };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("entity is required");
    this._config = {
      style: "forecast", mode: "auto", show_history: true, smooth: true, history_hours: 24, forecast_hours: 12, ...config,
    };
    if (!STYLES.includes(this._config.style)) this._config.style = "forecast";
    this._renderKey = "";
    this._history = null;
    this._historyFetched = 0;
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  getCardSize() {
    const style = this._config?.style || "forecast";
    if (style === "compact") return 2;
    if (style === "ring") return 3;
    return this._historyHours() || style === "forecast" ? 6 : 4;
  }

  getGridOptions() {
    const style = this._config?.style || "forecast";
    // "auto" lets the dashboard size the card to its content, so nothing
    // spills into the card below whatever the style shows.
    if (style === "compact") return { columns: 6, rows: "auto", min_columns: 3, min_rows: 2 };
    if (style === "ring") return { columns: 12, rows: "auto", min_columns: 6, min_rows: 3 };
    if (style === "forecast") return { columns: 12, rows: "auto", min_columns: 6, min_rows: 4 };
    return { columns: 12, rows: "auto", min_columns: 6, min_rows: 3 };
  }

  // -- data ---------------------------------------------------------------------

  /** Hours of history to show; 0 when switched off (also the old "0 = off"). */
  _historyHours() {
    const c = this._config || {};
    if (c.show_history === false) return 0;
    const hours = Number(c.history_hours ?? 24);
    return Number.isFinite(hours) && hours > 0 ? hours : 0;
  }

  async _fetchHistory(entityId) {
    const hours = this._historyHours();
    if (!hours || !this._hass.callWS) return;
    const now = Date.now();
    if (now - this._historyFetched < 5 * 60 * 1000) return;
    this._historyFetched = now;
    try {
      const result = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: new Date(now - hours * 3600 * 1000).toISOString(),
        end_time: new Date(now).toISOString(),
        entity_ids: [entityId],
        minimal_response: true,
        no_attributes: true,
      });
      const rows = result[entityId] || [];
      this._history = rows
        .map((r) => ({ t: (r.lu ?? r.last_updated) * 1000, v: parseFloat(r.s ?? r.state) }))
        .filter((p) => Number.isFinite(p.v) && Number.isFinite(p.t));
      this._renderKey = "";
      this._render();
    } catch (err) {
      console.warn("level-watch-card: history unavailable", err);
    }
  }

  // -- rendering ----------------------------------------------------------------

  _render() {
    if (!this._config || !this._hass) return;
    const hass = this._hass;
    const t = TEXT[lang(hass)];
    const entityId = resolveLevelEntity(hass, this._config.entity);
    const state = entityId && hass.states[entityId];
    const key = [entityId, state?.last_updated, state?.state, lang(hass), this._history?.length,
      hass.themes?.darkMode].join("|");
    if (key === this._renderKey) return;
    this._renderKey = key;

    if (!state) {
      const msg = hass.states[this._config.entity] ? t.not_level_watch : t.not_found;
      this._cardEl.innerHTML = `<ha-card><div class="warn">${esc(msg)}: ${esc(this._config.entity)}</div></ha-card>`;
      return;
    }
    this._fetchHistory(entityId);

    const a = state.attributes;
    const level = parseFloat(state.state);
    const hasLevel = Number.isFinite(level);
    const mode = this._config.mode === "auto" || !this._config.mode
      ? (a.kind === "tank" ? "tank" : "water")
      : this._config.mode;
    const color = a.stage ? a.color : this._normalColor(a);
    const title = this._config.title ?? (hass.devices?.[hass.entities?.[entityId]?.device_id]?.name
      || (a.friendly_name || "").replace(/\s+(Pegel|Level)$/i, ""));
    const fmt = (v, d = 1) => new Intl.NumberFormat(hass.locale?.language || "en", {
      maximumFractionDigits: d, minimumFractionDigits: 0,
    }).format(v);

    const quality = a.quality || (hasLevel ? "ok" : "no_data");
    const qualityNote = quality === "ok" ? "" : `<div class="quality">${esc(t[quality] || quality)}</div>`;

    const c = { a, level, hasLevel, mode, color, title, fmt, t, quality, qualityNote,
      dim: quality === "ok" ? "" : "dim" };
    const style = this._config.style;
    const content = style === "classic" ? this._classic(c)
      : style === "ring" ? this._ring(c)
        : style === "compact" ? this._compact(c)
          : this._forecast(c);
    this._entityId = entityId;
    this._lastCtx = c;
    this._cardEl.innerHTML = `
      <ha-card class="${style}" style="--lw-color:${esc(color)}">${content}</ha-card>`;
    this._bindChart();
    this._cardEl.querySelector("ha-card").addEventListener("click", (event) => {
      if (event.target.closest(".edit")) {
        event.stopPropagation();
        this._openEditor();
        return;
      }
      const ev = new Event("hass-more-info", { bubbles: true, composed: true });
      ev.detail = { entityId };
      this.dispatchEvent(ev);
    });
  }

  /** Fill colour without an active stage: the card's own choice, else by unit. */
  _normalColor(a) {
    const rgb = this._config.color;
    if (Array.isArray(rgb) && rgb.length === 3) return toHex(rgb);
    if (typeof rgb === "string" && /^#[0-9a-f]{6}$/i.test(rgb)) return rgb;
    return unitOf(a) === "kg" ? NORMAL_SALT : NORMAL_WATER;
  }

  /** Water with waves, or granules (salt, pellets) that lie still. */
  _fillShape(a, surface, x, width, bottom, fill) {
    const kind = this._config.fill || "auto";
    const granular = kind === "granules" || (kind === "auto" && unitOf(a) === "kg");
    return granular ? granules(surface, x, width, bottom, fill) : waves(surface, x, width, bottom, fill);
  }

  /** Pencil that opens the threshold editor; only admins may change thresholds. */
  _editButton(c) {
    return this._hass?.user?.is_admin
      ? `<button class="edit" title="${esc(c.t.edit_thresholds)}" aria-label="${esc(c.t.edit_thresholds)}">${icon("pencil")}</button>`
      : "";
  }

  _head(c) {
    const edit = this._editButton(c);
    return `<div class="head"><div class="title">${esc(c.title)}</div><div class="headright">${this._stageChip(c.a, c.t)}${edit}</div></div>`;
  }

  // -- threshold editor -----------------------------------------------------------

  async _openEditor() {
    const t = TEXT[lang(this._hass)];
    try {
      const res = await this._hass.callWS({ type: "level_watch/thresholds", entity_id: this._entityId });
      this._editor = {
        draft: res.thresholds.map((th) => ({ ...th, color: toHex(th.color) })),
        targets: res.targets || {},
        query: {},
        test: {},
        open: new Set(),
        error: "",
        saving: false,
      };
    } catch (err) {
      this._editor = { draft: [], targets: {}, query: {}, test: {}, open: new Set(), error: `${t.err_save}: ${err.message || err}`, saving: false };
    }
    this._renderEditor();
    if (!this._dialog.open) this._dialog.showModal();
  }

  _closeEditor() {
    this._dialog.close();
    this._editor = null;
  }

  _bindEditor() {
    const dlg = this._dialog;
    dlg.addEventListener("click", (ev) => {
      if (ev.target === dlg) { this._closeEditor(); return; }
      const btn = ev.target.closest("[data-act]");
      if (!btn || !this._editor) return;
      const idx = Number(btn.dataset.idx);
      const ed = this._editor;
      const t = TEXT[lang(this._hass)];
      switch (btn.dataset.act) {
        case "close": this._closeEditor(); return;
        case "add": {
          const level = this._lastCtx?.hasLevel ? Math.round(this._lastCtx.level) : 0;
          ed.draft.push({ name: t.new_threshold, value: level, direction: "above", hysteresis: 2,
            color: "#f57c00", notify: false, targets: [], critical: false, message: "", clear_message: true, repeat: 0 });
          ed.open.add(ed.draft.length - 1);
          break;
        }
        case "delete": {
          ed.draft.splice(idx, 1);
          ed.open = new Set([...ed.open].filter((i) => i !== idx).map((i) => (i > idx ? i - 1 : i)));
          break;
        }
        case "toggle": if (ed.open.has(idx)) ed.open.delete(idx); else ed.open.add(idx); break;
        case "dir": ed.draft[idx].direction = btn.dataset.dir; break;
        case "untarget": ed.draft[idx].targets = ed.draft[idx].targets.filter((x) => x !== btn.dataset.id); break;
        case "save": this._saveEditor(); return;
        case "test": this._testThreshold(idx); return;
        default: return;
      }
      this._renderEditor();
    });
    dlg.addEventListener("input", (ev) => this._editorInput(ev, false));
    dlg.addEventListener("change", (ev) => this._editorInput(ev, true));
    dlg.addEventListener("cancel", () => { this._editor = null; });
  }

  _editorInput(ev, structural) {
    const el = ev.target;
    const field = el.dataset?.field;
    if (!field || !this._editor) return;
    const th = this._editor.draft[Number(el.dataset.idx)];
    if (!th) return;
    if (field === "tsearch") {
      // Filter in place, so the search field keeps its focus.
      this._editor.query[el.dataset.idx] = el.value;
      filterTargets(el.closest(".tg"), el.value);
      return;
    }
    if (field === "target") {
      if (!structural) return;
      const set = new Set(th.targets);
      if (el.checked) set.add(el.value); else set.delete(el.value);
      th.targets = [...set];
      const box = el.closest(".tg")?.querySelector(".tsel");
      if (box) box.innerHTML = this._targetChips(th, Number(el.dataset.idx));
      return;
    } else if (el.type === "checkbox") {
      th[field] = el.checked;
    } else if (el.type === "number") {
      th[field] = el.value === "" ? null : Number(el.value);
    } else {
      th[field] = el.value;
    }
    this._editor.error = "";
    // Re-render only for switches; typing keeps focus and just refreshes the preview.
    if (structural && el.type === "checkbox" && field === "notify") this._renderEditor();
    else this._renderPreview();
  }

  /** Chosen targets as removable chips, then a searchable, grouped list. */
  _targetPicker(th, i, groups) {
    const t = TEXT[lang(this._hass)];
    const count = groups.reduce((n, g) => n + g.items.length, 0);
    const query = this._editor.query[i] || "";
    const list = groups.map((g) => `
      <div class="tgrp"><div class="tgh">${esc(g.title)}</div>
        ${g.items.map((it) => `<label class="trow" data-q="${esc(`${it.name} ${it.sub}`.toLowerCase())}" title="${esc(it.sub)}">
          <input type="checkbox" data-field="target" data-idx="${i}" value="${esc(it.id)}" ${th.targets.includes(it.id) ? "checked" : ""}>
          <span class="tn">${esc(it.name)}</span><span class="ts">${esc(it.sub)}</span></label>`).join("")}
      </div>`).join("");
    const html = `<div class="tg">
      <div class="tsel">${this._targetChips(th, i)}</div>
      ${count > 6 ? `<input class="tsearch" type="search" data-field="tsearch" data-idx="${i}" placeholder="${esc(t.t_search)}" value="${esc(query)}">` : ""}
      <div class="tlist ${count > 6 ? "scroll" : ""}">${list}<div class="hint tnone" hidden>${esc(t.t_nomatch)}</div></div>
    </div>`;
    return html;
  }

  _testResult(i) {
    const t = TEXT[lang(this._hass)];
    const r = this._editor?.test?.[i];
    if (!r) return `<small>${esc(t.t_test_hint)}</small>`;
    if (r.busy) return `<small>${esc(t.t_testing)}</small>`;
    if (r.error) return `<small class="bad">${esc(r.error)}</small>`;
    const names = Object.fromEntries(groupTargets(this._editor.targets, this._hass, t)
      .flatMap((g) => g.items.map((it) => [it.id, it.name])));
    const ok = r.sent ? `<small class="good">${esc(r.sent === 1 ? t.t_sent1 : t.t_sentn.replace("{n}", r.sent))}</small>` : "";
    const bad = r.failed?.length
      ? `<small class="bad">${esc(t.t_failed)}: ${r.failed.map((f) => esc(names[f.target] || f.target)).join(", ")}</small>` : "";
    return `${ok}${bad}`;
  }

  async _testThreshold(i) {
    const ed = this._editor;
    const th = ed?.draft[i];
    if (!th) return;
    const t = TEXT[lang(this._hass)];
    const show = () => {
      const box = this._dialog.querySelector(`.tres[data-idx="${i}"]`);
      if (box) box.innerHTML = this._testResult(i);
    };
    if (!th.targets.length) { ed.test[i] = { error: t.t_pick }; show(); return; }
    ed.test[i] = { busy: true };
    show();
    try {
      ed.test[i] = await this._hass.callWS({
        type: "level_watch/thresholds/test",
        entity_id: this._entityId,
        threshold: {
          ...th,
          name: String(th.name || "").trim() || t.new_threshold,
          value: Number.isFinite(th.value) ? th.value : 0,
          color: toRgb(th.color),
          hysteresis: Number(th.hysteresis) || 0,
          repeat: Number(th.repeat) || 0,
        },
      });
    } catch (err) {
      ed.test[i] = { error: `${t.t_failed}: ${err.message || err.code || err}` };
    }
    show();
  }

  _targetChips(th, i) {
    const t = TEXT[lang(this._hass)];
    if (!th.targets.length) return `<span class="hint">${esc(t.t_none)}</span>`;
    const names = Object.fromEntries(groupTargets(this._editor.targets, this._hass, t)
      .flatMap((g) => g.items.map((it) => [it.id, it.name])));
    return th.targets.map((id) => `<button class="tchip" data-act="untarget" data-idx="${i}" data-id="${esc(id)}" title="${esc(t.t_remove)}">
      ${esc(names[id] || id)}<ha-icon icon="mdi:close"></ha-icon></button>`).join("");
  }

  _draftThresholds() {
    return (this._editor?.draft || [])
      .filter((th) => Number.isFinite(th.value))
      .map((th) => ({ name: th.name, value: th.value, direction: th.direction, color: th.color, active: false }));
  }

  _applyTargetSearch() {
    for (const input of this._dialog.querySelectorAll(".tsearch")) filterTargets(input.closest(".tg"), input.value);
  }

  _renderPreview() {
    const box = this._dialog.querySelector(".pv");
    if (!box || !this._lastCtx) return;
    const c = { ...this._lastCtx, a: { ...this._lastCtx.a, thresholds: this._draftThresholds() } };
    box.innerHTML = this._zoneBar(c);
  }

  _renderEditor() {
    const ed = this._editor;
    if (!ed) return;
    const t = TEXT[lang(this._hass)];
    const groups = groupTargets(ed.targets, this._hass, t);
    const u = unitOf(this._lastCtx?.a);
    const rows = ed.draft.map((th, i) => {
      const open = ed.open.has(i);
      const targets = groups.length ? this._targetPicker(th, i, groups) : `<div class="hint">${esc(t.no_targets)}</div>`;
      const details = open ? `
        <div class="details">
          <label class="fld"><span>${t.f_hysteresis}</span><span class="num"><input type="number" step="0.5" min="0" data-field="hysteresis" data-idx="${i}" value="${esc(th.hysteresis)}"><em>${esc(u)}</em></span></label>
          <label class="sw"><input type="checkbox" data-field="notify" data-idx="${i}" ${th.notify ? "checked" : ""}><span class="track"></span><span>${t.f_notify}</span></label>
          ${th.notify ? `
            <div class="fld"><span>${t.f_targets}</span><div class="targets">${targets}</div></div>
            <div class="ttest"><button class="tbtn" data-act="test" data-idx="${i}"><ha-icon icon="mdi:send"></ha-icon>${t.t_test}</button>
              <span class="tres" data-idx="${i}">${this._testResult(i)}</span></div>
            <label class="sw"><input type="checkbox" data-field="critical" data-idx="${i}" ${th.critical ? "checked" : ""}><span class="track"></span><span>${t.f_critical}</span></label>
            <label class="sw"><input type="checkbox" data-field="clear_message" data-idx="${i}" ${th.clear_message ? "checked" : ""}><span class="track"></span><span>${t.f_clear}</span></label>
            <label class="fld"><span>${t.f_repeat}</span><span class="num"><input type="number" step="1" min="0" data-field="repeat" data-idx="${i}" value="${esc(th.repeat)}"><em>min</em></span></label>
            <label class="fld"><span>${t.f_message}</span><textarea rows="2" data-field="message" data-idx="${i}">${esc(th.message)}</textarea><small>${esc(t.f_message_hint)}</small></label>
          ` : ""}
        </div>` : "";
      return `
        <div class="row ${open ? "open" : ""}" style="--th:${esc(th.color)}">
          <div class="main">
            <input class="swatch" type="color" data-field="color" data-idx="${i}" value="${esc(th.color)}" aria-label="Farbe">
            <input class="name" type="text" data-field="name" data-idx="${i}" value="${esc(th.name)}" aria-label="${t.f_name}">
            <div class="seg" role="group">
              <button data-act="dir" data-dir="above" data-idx="${i}" class="${th.direction === "above" ? "on" : ""}" title="${t.f_above}">≥</button>
              <button data-act="dir" data-dir="below" data-idx="${i}" class="${th.direction === "below" ? "on" : ""}" title="${t.f_below}">≤</button>
            </div>
            <span class="num val"><input type="number" step="0.5" data-field="value" data-idx="${i}" value="${esc(th.value ?? "")}" aria-label="${t.f_value}"><em>${esc(u)}</em></span>
            <button class="ib ${th.notify ? "bell" : "bell off"}" data-act="toggle" data-idx="${i}" title="${t.more}">${icon("bell")}</button>
            <button class="ib" data-act="toggle" data-idx="${i}" title="${t.more}">${icon("chevron", open ? "up" : "")}</button>
            <button class="ib del" data-act="delete" data-idx="${i}" title="${t.delete}">${icon("trash")}</button>
          </div>
          ${details}
        </div>`;
    }).join("");
    this._dialog.innerHTML = `
      <div class="dlg">
        <div class="dhead">
          <div><div class="dtitle">${t.edit_thresholds}</div><div class="dsub">${esc(this._lastCtx?.title || "")}</div></div>
          <button class="ib" data-act="close" aria-label="${t.cancel}">${icon("close")}</button>
        </div>
        <div class="pvlabel">${t.preview}</div>
        <div class="pv"></div>
        <div class="rows">${rows || `<div class="empty">${t.no_thresholds}</div>`}</div>
        <button class="add" data-act="add">${icon("plus")}<span>${t.add_threshold}</span></button>
        ${ed.error ? `<div class="err">${esc(ed.error)}</div>` : ""}
        <div class="dfoot">
          <button class="btn" data-act="close">${t.cancel}</button>
          <button class="btn primary" data-act="save" ${ed.saving ? "disabled" : ""}>${ed.saving ? t.saving : t.save}</button>
        </div>
      </div>`;
    this._applyTargetSearch();
    this._renderPreview();
  }

  async _saveEditor() {
    const ed = this._editor;
    const t = TEXT[lang(this._hass)];
    if (ed.draft.some((th) => !String(th.name || "").trim())) ed.error = t.err_name;
    else if (ed.draft.some((th) => !Number.isFinite(th.value))) ed.error = t.err_value;
    else if (ed.draft.some((th) => th.notify && !th.targets.length)) ed.error = t.err_targets;
    if (ed.error) { this._renderEditor(); return; }
    ed.saving = true;
    this._renderEditor();
    try {
      await this._hass.callWS({
        type: "level_watch/thresholds/save",
        entity_id: this._entityId,
        thresholds: ed.draft.map((th) => ({
          ...th,
          name: String(th.name).trim(),
          color: toRgb(th.color),
          hysteresis: Number(th.hysteresis) || 0,
          repeat: Number(th.repeat) || 0,
        })),
      });
      this._closeEditor();
    } catch (err) {
      ed.saving = false;
      ed.error = `${t.err_save}: ${err.message || err.code || err}`;
      this._renderEditor();
    }
  }

  // -- style: classic -----------------------------------------------------------

  _classic(c) {
    const { a, level, hasLevel, mode, color, fmt, t } = c;
    const visual = mode === "tank" ? this._tankSvg(a, level, color) : this._waterSvg(a, level, color);
    const stats = mode === "tank"
      ? this._tankStats(a, level, hasLevel, fmt, t)
      : this._waterStats(a, level, hasLevel, fmt, t);
    return `${this._head(c)}
      <div class="body ${c.dim}">
        <div class="visual">${visual}</div>
        <div class="stats">${stats}</div>
      </div>
      ${c.qualityNote}
      ${this._historyHours() ? this._forecastChart(c) : ""}`;
  }

  // -- style: forecast (zone bar + history with projection) ---------------------

  _range(c) {
    const { a, level, mode } = c;
    if (mode === "tank") {
      const top = Number.isFinite(a.top) && a.top > 0 ? a.top
        : Math.max(level || 0, ...(a.thresholds || []).map((x) => x.value), 1) * 1.1;
      return [Math.min(0, a.reference_min ?? 0), top];
    }
    if (Number.isFinite(a.reference_min) && Number.isFinite(a.reference_max)) {
      // Fixed references give clean ends; widen only if a value lies outside.
      const values = [level, ...(a.thresholds || []).map((x) => x.value)].filter(Number.isFinite);
      return [Math.min(a.reference_min, ...values), Math.max(a.reference_max, ...values)];
    }
    return this._waterRange(a, level);
  }

  _bigValue(c) {
    const { a, level, hasLevel, mode, fmt } = c;
    if (mode === "tank" && Number.isFinite(a.percent) && !isAmount(a)) return `${fmt(a.percent, 0)}<span class="unit">%</span>`;
    return hasLevel ? `${fmt(level, amountDigits(a, level))}<span class="unit">${esc(unitOf(a))}</span>` : "–";
  }

  _forecast(c) {
    const { a, mode, fmt, t } = c;
    const rows = [];
    const next = a.next_threshold && Number.isFinite(a.hours_to_next)
      ? (a.thresholds || []).find((x) => x.name === a.next_threshold) : null;
    if (next) {
      rows.push(`<div class="line"><span class="dot" style="background:${esc(next.color)}"></span>${esc(next.name)} ${t.expected} <b>${esc(this._when(a.hours_to_next, t))}</b></div>`);
    }
    if (mode === "tank") {
      if (Number.isFinite(a.days_left)) {
        rows.push(`<div class="line">${t.left} <b>${esc(this._duration(a.days_left * 24, t, fmt))}</b> <span class="small">(${t.until} ${esc(this._date(a.days_left * 24))})</span></div>`);
      }
      const parts = [];
      if (Number.isFinite(a.volume)) parts.push(`${fmt(a.volume, 0)} L${Number.isFinite(a.capacity) ? ` ${t.of} ${fmt(a.capacity, 0)} L` : ""}`);
      else if (isAmount(a) && Number.isFinite(a.percent) && Number.isFinite(a.reference_max)) {
        parts.push(`${fmt(a.percent, 0)} % ${t.of} ${fmt(a.reference_max)} ${esc(unitOf(a))}`);
      }
      if (Number.isFinite(a.consumption)) parts.push(`${fmt(a.consumption)} ${esc(amountUnit(a))} ${t.per_day}`);
      if (Number.isFinite(a.hours_to_full)) parts.push(`${t.full_in} ${this._duration(a.hours_to_full, t, fmt, true)}`);
      if (parts.length) rows.push(`<div class="small">${esc(parts.join(" · "))}</div>`);
    } else {
      const parts = [
        Number.isFinite(a.min_24h) ? `${t.min} ${fmt(a.min_24h)}` : "",
        Number.isFinite(a.max_24h) ? `${t.max} ${fmt(a.max_24h)}` : "",
        Number.isFinite(a.change_24h) ? `${t.change} ${a.change_24h > 0 ? "+" : ""}${fmt(a.change_24h)}` : "",
      ].filter(Boolean);
      if (parts.length) rows.push(`<div class="small">${esc(parts.join(" · "))} ${esc(unitOf(a))}</div>`);
    }
    return `${this._head(c)}
      <div class="fc ${c.dim}">
        <div class="valrow"><div class="big">${this._bigValue(c)}</div>${this._trendLine(a, fmt, t)}</div>
        ${this._zoneBar(c)}
        ${this._forecastChart(c)}
        ${rows.join("")}
      </div>
      ${c.qualityNote}`;
  }

  _zoneBar(c) {
    const { a, level, hasLevel, fmt } = c;
    const ths = a.thresholds || [];
    const [lo, hi] = this._range(c);
    const w = 300;
    const x = (v) => Math.max(0, Math.min(w, ((v - lo) / (hi - lo)) * w));
    const bounds = [lo, ...ths.map((th) => th.value).filter((v) => v > lo && v < hi), hi]
      .sort((p, q) => p - q);
    // Every zone keeps its full color (dimming turns colors muddy on dark
    // themes); the zone holding the level is drawn taller instead.
    let rects = "";
    let hereDone = false;
    for (let i = 0; i < bounds.length - 1; i += 1) {
      const mid = (bounds[i] + bounds[i + 1]) / 2;
      const stage = stageAt(ths, mid);
      const col = stage ? stage.color : NORMAL_ZONE;
      const tip = `${stage ? stage.name : c.t.normal} · ${fmt(bounds[i], 0)}–${fmt(bounds[i + 1], 0)} ${unitOf(c.a)}`;
      const here = hasLevel && !hereDone && level >= bounds[i] && level <= bounds[i + 1];
      if (here) hereDone = true;
      const x0 = x(bounds[i]) + (i ? 1 : 0);
      const x1 = x(bounds[i + 1]) - (i < bounds.length - 2 ? 1 : 0);
      const [y0, hgt] = here ? [12, 16] : [16, 8];
      // An invisible full-height strip makes the thin zones easy to hover.
      rects += `<g class="zone"><title>${esc(tip)}</title>`
        + `<rect x="${x0}" y="4" width="${Math.max(0, x1 - x0)}" height="32" fill="transparent"/>`
        + `<rect x="${x0}" y="${y0}" width="${Math.max(0, x1 - x0)}" height="${hgt}" rx="${here ? 4 : 3}" fill="${esc(col)}" class="zfill${here ? "" : " zoneoff"}"/></g>`;
    }
    let marker = "";
    if (hasLevel) {
      const lx = x(level);
      marker = `<line x1="${lx}" x2="${lx}" y1="9" y2="31" class="mark"/><polygon points="${lx - 5},3 ${lx + 5},3 ${lx},9" class="markfill"/>`;
      if (Number.isFinite(a.rate) && (a.trend === "rising" || a.trend === "falling")) {
        const fh = Number(this._config.forecast_hours) || 12;
        const target = level + a.rate * Math.min(fh, Number.isFinite(a.hours_to_next) ? a.hours_to_next : fh);
        const tx = x(target);
        if (Math.abs(tx - lx) > 4) {
          marker += `<line x1="${lx}" x2="${tx}" y1="20" y2="20" class="proj"/>`
            + `<circle cx="${tx}" cy="20" r="3" class="projdot"/>`;
        }
      }
    }
    let labels = "";
    let lastX = -100;
    for (const v of bounds) {
      const lx = x(v);
      if (lx - lastX < 30 && v !== hi) continue;
      if (v === hi && lx - lastX < 30) continue;
      const anchor = lx < 10 ? "start" : lx > w - 10 ? "end" : "middle";
      labels += `<text x="${lx}" y="44" text-anchor="${anchor}" class="zl">${esc(fmt(v, 0))}</text>`;
      lastX = lx;
    }
    return `<svg class="zones" viewBox="0 0 ${w} 48" aria-hidden="true">
      ${rects}${marker}${labels}</svg>`;
  }

  _forecastChart(c) {
    const { a, level, hasLevel, color, t } = c;
    const unit = unitOf(a);
    const hist = this._historyHours();
    const fh = Number(this._config.forecast_hours) || 12;
    const now = Date.now();
    const t0 = now - (hist || 6) * 3600e3;
    const t1 = now + fh * 3600e3;
    const pts = (hist ? this._history || [] : []).filter((p) => p.t >= t0 - 3600e3);
    let proj = null;
    if (hasLevel && Number.isFinite(a.rate) && (a.trend === "rising" || a.trend === "falling")) {
      const reach = Number.isFinite(a.hours_to_next) && a.hours_to_next <= fh;
      const hrs = reach ? a.hours_to_next : fh;
      proj = { h: hrs, v: level + a.rate * hrs, reach };
    }
    const values = pts.filter((p) => p.t >= t0).map((p) => p.v);
    if (hasLevel) values.push(level);
    if (proj) values.push(proj.v);
    if (!values.length) return "";

    // Scale to the readings, so the curve uses the full height. Thresholds
    // join only when they lie close by, or when the forecast reaches them.
    let lo = Math.min(...values);
    let hi = Math.max(...values);
    const minSpan = unit === "%" ? 4 : 10;
    if (hi - lo < minSpan) { const m = (hi + lo) / 2; lo = m - minSpan / 2; hi = m + minSpan / 2; }
    const pad = (hi - lo) * 0.12;
    lo -= pad;
    hi += pad;
    const ths = a.thresholds || [];
    const next = ths.find((th) => th.name === a.next_threshold);
    const band = (hi - lo) * 0.15;
    for (const th of ths) {
      if ((proj?.reach && th === next) || (th.value >= lo - band && th.value <= hi + band)) {
        lo = Math.min(lo, th.value - pad / 2);
        hi = Math.max(hi, th.value + pad / 2);
      }
    }

    const W = 520;
    const H = 200;
    const top = 16;
    const bottom = 178;
    const x = (ms) => ((ms - t0) / (t1 - t0)) * W;
    const y = (v) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);
    const nx = x(now);
    const fmt = new Intl.NumberFormat(this._hass?.locale?.language || "en", { maximumFractionDigits: 1 });

    let d = "";
    let curve = null;
    if (this._config.smooth !== false && pts.length > 1) {
      curve = smoothCurve(pts, t0, now, hasLevel ? level : null, x, y);
      d = curve.d;
    } else {
      pts.forEach((p, i) => {
        const px = Math.max(0, x(p.t)).toFixed(1);
        d += i ? ` H${px} V${y(p.v).toFixed(1)}` : `M${px} ${y(p.v).toFixed(1)}`;
      });
      if (hasLevel) d += d ? ` H${nx.toFixed(1)} V${y(level).toFixed(1)}` : `M${nx.toFixed(1)} ${y(level).toFixed(1)}`;
    }
    const startX = pts.length ? Math.max(0, x(pts[0].t)) : nx;
    const area = d ? `${d} V${bottom} H${startX.toFixed(1)} Z` : "";

    // Threshold lines inside the range; a name only where it does not
    // collide with the one above (the tooltip still names every line).
    let lastLabel = -Infinity;
    const lines = ths
      .filter((th) => th.value >= lo && th.value <= hi)
      .sort((p, q) => q.value - p.value)
      .map((th) => {
        const ty = y(th.value);
        let label = "";
        if (ty - lastLabel >= 18) {
          label = `<text x="4" y="${(ty - 4).toFixed(1)}" class="cl" fill="${esc(th.color)}">${esc(th.name)}</text>`;
          lastLabel = ty;
        }
        return hoverLine(this._thrTip(th, a), 0, ty, W, ty,
          `<line x1="0" x2="${W}" y1="${ty}" y2="${ty}" stroke="${esc(th.color)}" class="thr ${th.active ? "on" : ""}"/>${label}`);
      }).join("");

    // The nearest threshold above and below the range, as a hint at the edge.
    const above = ths.filter((th) => th.value > hi).sort((p, q) => p.value - q.value)[0];
    const below = ths.filter((th) => th.value < lo).sort((p, q) => q.value - p.value)[0];
    const hint = (th, yy, arrow) => th
      ? `<g class="hov"><title>${esc(this._thrTip(th, a))}</title><text x="${W - 2}" y="${yy}" text-anchor="end" class="cl" fill="${esc(th.color)}">${arrow} ${esc(th.name)} · ${fmt.format(th.value)} ${esc(unit)}</text></g>`
      : "";

    let projSvg = "";
    if (proj) {
      const px = x(now + proj.h * 3600e3);
      const py = y(proj.v);
      projSvg = `<line x1="${nx}" y1="${y(level)}" x2="${px}" y2="${py}" stroke="${esc(color)}" class="projline"/>`;
      if (proj.reach && next) {
        projSvg += `<circle cx="${px}" cy="${py}" r="4.5" fill="var(--card-background-color, #fff)" stroke="${esc(next.color)}" stroke-width="2"/>`;
      }
    }

    // Everything the pointer handler needs to read a value at a position.
    this._chart = { t0, t1, now, W, H, top, bottom, lo, hi, pts, curve, level: hasLevel ? level : null,
      rate: proj ? a.rate : 0, projH: proj ? proj.h : 0, unit, ths, color };

    return `<div class="chartwrap">
      <svg class="chart" viewBox="0 0 ${W} ${H}" aria-hidden="true">
        ${area ? `<path d="${area}" fill="${esc(color)}" opacity="0.12"/>` : ""}
        ${lines}
        <line x1="${nx}" x2="${nx}" y1="${top - 8}" y2="${bottom}" class="nowline"/>
        ${d ? `<path d="${d}" fill="none" stroke="${esc(color)}" stroke-width="2.2"/>` : ""}
        ${projSvg}
        ${hasLevel ? `<circle cx="${nx}" cy="${y(level)}" r="4" fill="${esc(color)}"/>` : ""}
        ${hint(above, 11, "↑")}
        ${hint(below, bottom - 4, "↓")}
        <text x="0" y="${H - 4}" class="cl">−${hist || 6} h</text>
        <text x="${nx}" y="${H - 4}" class="cl" text-anchor="middle">${esc(t.now)}</text>
        <text x="${W}" y="${H - 4}" class="cl" text-anchor="end">+${fh} h</text>
        <g class="cross" style="display:none">
          <line class="crossline" y1="${top - 6}" y2="${bottom}"/>
          <circle class="crossdot" r="5"/>
        </g>
        <rect class="chit" x="0" y="0" width="${W}" height="${bottom + 4}" fill="transparent"/>
      </svg>
      <div class="ctip" style="display:none"></div>
    </div>`;
  }

  /** Value of the history (or the forecast) at a point in time. */
  _chartValueAt(ms) {
    const ch = this._chart;
    if (ms > ch.now) {
      if (ch.level === null) return null;
      const h = Math.min((ms - ch.now) / 3600e3, ch.projH || 0);
      return ch.level + (ch.rate || 0) * h;
    }
    let v = null;
    for (const p of ch.pts) {
      if (p.t > ms) break;
      v = p.v; // the history is a step line: a value holds until the next one
    }
    return v ?? ch.pts[0]?.v ?? ch.level;
  }

  _bindChart() {
    const wrap = this._cardEl.querySelector(".chartwrap");
    if (!wrap || !this._chart) return;
    const svg = wrap.querySelector("svg");
    const hit = wrap.querySelector(".chit");
    const cross = wrap.querySelector(".cross");
    const tip = wrap.querySelector(".ctip");
    const t = TEXT[lang(this._hass)];
    const loc = this._hass?.locale?.language || "en";
    const show = (clientX) => {
      const ch = this._chart;
      const r = svg.getBoundingClientRect();
      const px = Math.max(0, Math.min(ch.W, ((clientX - r.left) / r.width) * ch.W));
      const ms = ch.t0 + (px / ch.W) * (ch.t1 - ch.t0);
      const raw = this._chartValueAt(ms);
      if (raw === null || !Number.isFinite(raw)) { hide(); return; }
      // Round first, so the shown value and its stage always agree.
      const v = Math.round(raw * 10) / 10;
      const onCurve = ch.curve && ms <= ch.now ? curveY(ch.curve, px) : null;
      const yy = onCurve ?? ch.bottom - ((v - ch.lo) / (ch.hi - ch.lo)) * (ch.bottom - ch.top);
      const line = cross.querySelector(".crossline");
      line.setAttribute("x1", px);
      line.setAttribute("x2", px);
      const dot = cross.querySelector(".crossdot");
      dot.setAttribute("cx", px);
      dot.setAttribute("cy", Math.max(ch.top - 6, Math.min(ch.bottom, yy)));
      dot.setAttribute("stroke", ch.color);
      cross.style.display = "";
      const at = new Date(ms);
      const when = `${at.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "numeric" })} ${at.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" })}`;
      const stage = stageAt(ch.ths, v);
      const num = new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v);
      tip.innerHTML = `<div class="ctime">${ms > ch.now ? `${esc(t.forecast_tip)} · ` : ""}${esc(when)}</div>`
        + `<div><b>${esc(num)} ${esc(ch.unit)}</b> <span style="color:${esc(stage ? stage.color : "var(--secondary-text-color)")}">● ${esc(stage ? stage.name : t.normal)}</span></div>`;
      tip.style.display = "block";
      const scale = r.width / ch.W;
      const left = px * scale - tip.offsetWidth / 2;
      tip.style.left = `${Math.max(0, Math.min(r.width - tip.offsetWidth, left))}px`;
      tip.style.top = `${Math.max(0, yy * scale - tip.offsetHeight - 12)}px`;
    };
    const hide = () => { cross.style.display = "none"; tip.style.display = "none"; };
    hit.addEventListener("pointermove", (ev) => show(ev.clientX));
    hit.addEventListener("pointerdown", (ev) => show(ev.clientX));
    hit.addEventListener("pointerleave", hide);
    // Tapping the chart shows the value instead of opening the more-info dialog.
    wrap.addEventListener("click", (ev) => ev.stopPropagation());
  }

  _when(hours, t) {
    if (hours < 1) return `${t.in_short} ${Math.max(1, Math.round(hours * 60))} ${t.min_u}`;
    const at = new Date(Date.now() + hours * 3600e3);
    const loc = this._hass.locale?.language || "en";
    const time = at.toLocaleTimeString(loc, { hour: "2-digit", minute: "2-digit" });
    const today = new Date();
    const days = Math.round((new Date(at.toDateString()) - new Date(today.toDateString())) / 86400e3);
    if (days === 0) return `${t.today} ${time}`;
    if (days === 1) return `${t.tomorrow} ${time}`;
    return `${at.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short" })} ${time}`;
  }

  _date(hours) {
    const at = new Date(Date.now() + hours * 3600e3);
    return at.toLocaleDateString(this._hass.locale?.language || "en", { day: "numeric", month: "short", year: hours > 24 * 300 ? "numeric" : undefined });
  }

  // -- style: ring ----------------------------------------------------------------

  _fraction(c, v) {
    const { a, mode } = c;
    if (mode === "tank" && a.shape === "horizontal_cylinder" && Number.isFinite(a.tank_diameter)) {
      const vol = (h) => segmentArea(a.tank_diameter, h);
      const bottom = vol(a.reference_min ?? 0);
      const full = vol(a.top) - bottom;
      return full > 0 ? clamp01((vol(v) - bottom) / full) : 0;
    }
    const [lo, hi] = mode === "tank"
      ? [a.reference_min ?? 0, this._range(c)[1]]
      : [a.reference_min ?? this._range(c)[0], a.reference_max ?? this._range(c)[1]];
    return clamp01((v - lo) / (hi - lo));
  }

  _ring(c) {
    const { a, level, hasLevel, mode, color, fmt, t } = c;
    const frac = mode === "tank" && Number.isFinite(a.percent) ? a.percent / 100
      : hasLevel ? this._fraction(c, level) : 0;
    const r = 48;
    const len = 2 * Math.PI * r;
    const ticks = (a.thresholds || []).map((th) => {
      const ang = this._fraction(c, th.value) * 360;
      return `<g class="hov" transform="rotate(${ang} 60 60)"><title>${esc(this._thrTip(th, a))}</title>`
        + `<line x1="60" y1="0" x2="60" y2="24" class="hit"/>`
        + `<line x1="60" y1="4" x2="60" y2="20" stroke="${esc(th.color)}" stroke-width="2.5"/></g>`;
    }).join("");
    const weight = isAmount(a);
    const center = mode === "tank" && Number.isFinite(a.percent) && !weight
      ? `${fmt(a.percent, 0)} %` : (hasLevel ? `${fmt(level, weight ? amountDigits(a, level) : 0)}` : "–");
    let sub = hasLevel ? unitOf(a) : "";
    if (mode === "tank" && Number.isFinite(a.volume)) sub = `${fmt(a.volume, 0)} L`;
    else if (weight && Number.isFinite(a.percent)) sub = `${unitOf(a)} · ${fmt(a.percent, 0)} %`;
    const lines = [this._trendLine(a, fmt, t)];
    if (Number.isFinite(a.days_left)) lines.push(`<div class="line">${t.left} <b>${esc(this._duration(a.days_left * 24, t, fmt))}</b></div>`);
    if (Number.isFinite(a.consumption)) lines.push(`<div class="small">${fmt(a.consumption)} ${esc(amountUnit(a))} ${t.per_day}</div>`);
    if (Number.isFinite(a.hours_to_full)) lines.push(`<div class="line">${t.full_in} <b>${esc(this._duration(a.hours_to_full, t, fmt, true))}</b></div>`);
    lines.push(this._nextLine(a, t, fmt));
    if (a.last_refill) {
      lines.push(`<div class="small">${t.refilled} ${esc(new Date(a.last_refill).toLocaleDateString(this._hass.locale?.language || "en", { day: "numeric", month: "short" }))}</div>`);
    }
    return `${this._head(c)}
      <div class="body ${c.dim}">
        <svg class="ringsvg" viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="${r}" class="ringbg"/>
          ${frac > 0.005 ? `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${esc(color)}" stroke-width="12" stroke-linecap="round"
            stroke-dasharray="${(len * frac).toFixed(1)} ${len.toFixed(1)}" transform="rotate(-90 60 60)"/>` : ""}
          ${ticks}
          <text x="60" y="62" text-anchor="middle" class="ringval">${esc(center)}</text>
          <text x="60" y="80" text-anchor="middle" class="zl">${esc(sub)}</text>
        </svg>
        <div class="stats">${lines.join("")}</div>
      </div>
      ${c.qualityNote}`;
  }

  // -- style: compact ---------------------------------------------------------------

  _compact(c) {
    const { a, level, hasLevel, mode, color, fmt, t } = c;
    const frac = mode === "tank" && Number.isFinite(a.percent) ? a.percent / 100
      : hasLevel ? this._fraction(c, level) : 0;
    const stage = a.stage
      ? `<div class="cstage" style="color:${esc(a.color)}">${esc(a.stage)}</div>`
      : `<div class="cstage">${esc(t.normal)}</div>`;
    const hint = this._compactHint(c);
    // Thresholds as small coloured marks beside the bar, with their name on hover.
    const marks = (a.thresholds || []).filter((th) => Number.isFinite(th.value)).map((th) => {
      const y = this._fraction(c, th.value) * 100;
      return `<span class="cmark ${th.active ? "on" : ""}" style="bottom:${y.toFixed(1)}%;--m:${esc(th.color)}"
        title="${esc(this._thrTip(th, a))}"></span>`;
    }).join("");
    const icon = TREND_ICON[a.trend]
      ? `<svg class="ticon ${a.trend}" viewBox="0 0 24 24"><path d="${TREND_ICON[a.trend]}"/></svg>` : "";
    return `<div class="cbox ${c.dim}">
        <div class="cwrap"><div class="cbar"><div style="height:${(frac * 100).toFixed(1)}%;background:${esc(color)}"></div></div>${marks}</div>
        <div class="cinfo">
          <div class="ctop"><div class="ctitle">${esc(c.title)}</div>${this._editButton(c)}</div>
          <div class="cval">${this._bigValue(c)}</div>
          ${stage}
          ${hint || icon ? `<div class="chint" title="${esc(hint)}">${icon}<span>${esc(hint)}</span></div>` : ""}
        </div>
      </div>`;
  }

  /**
   * One line for the compact tile: the forecast if there is one, otherwise why
   * there is none yet, or how far the nearest threshold is.
   */
  _compactHint(c) {
    const { a, level, hasLevel, mode, fmt, t } = c;
    if (a.quality === "stale") return t.stale;
    if (a.quality === "unavailable") return t.unavailable;
    if (!hasLevel || a.quality === "no_data") return t.no_data;
    if (a.next_threshold && Number.isFinite(a.hours_to_next)) {
      // Time first, so it stays visible on a narrow tile.
      const when = `${t.in_short} ${this._duration(a.hours_to_next, t, fmt, true)}`;
      return `${when.charAt(0).toUpperCase()}${when.slice(1)}: ${a.next_threshold}`;
    }
    if (Number.isFinite(a.days_left)) return `${t.left} ${this._duration(a.days_left * 24, t, fmt)}`;
    if (Number.isFinite(a.hours_to_full)) return `${t.full_in} ${this._duration(a.hours_to_full, t, fmt, true)}`;
    if (mode === "tank" && a.consumption_status === "collecting") {
      const hours = (Date.parse(a.consumption_ready) - Date.now()) / 3600e3;
      return Number.isFinite(hours) && hours > 0.05 ? `${t.range_from} ${this._when(hours, t)}` : t.range_soon;
    }
    if (mode === "tank" && a.consumption_status === "no_use") return t.no_use;
    // Nothing moves: say how far the nearest threshold still is.
    const ahead = (a.thresholds || []).filter((th) => !th.active
      && (th.direction === "below" ? th.value < level : th.value > level));
    if (!ahead.length) return (a.thresholds || []).length ? "" : t.no_thr_short;
    const near = ahead.reduce((x, y) => (Math.abs(y.value - level) < Math.abs(x.value - level) ? y : x));
    return `${fmt(Math.abs(near.value - level))} ${unitOf(a)} ${t.to_threshold} ${near.name}`;
  }

  /** Tooltip text of a threshold line, e.g. "Meldestufe 2 · ≥ 350 cm (erreicht)". */
  _thrTip(th, a) {
    const t = TEXT[lang(this._hass)];
    const fmt = new Intl.NumberFormat(this._hass?.locale?.language || "en", { maximumFractionDigits: 1 });
    const sign = th.direction === "below" ? "≤" : "≥";
    return `${th.name} · ${sign} ${fmt.format(th.value)} ${unitOf(a)}${th.active ? ` (${t.reached})` : ""}`;
  }

  _levelTip(a, level) {
    const t = TEXT[lang(this._hass)];
    if (!Number.isFinite(level)) return t.level_now;
    const fmt = new Intl.NumberFormat(this._hass?.locale?.language || "en", { maximumFractionDigits: 1 });
    return `${t.level_now} ${fmt.format(level)} ${unitOf(a)}`;
  }

  _stageChip(a, t) {
    const name = a.stage || t.normal;
    const color = a.stage ? a.color : "var(--secondary-text-color)";
    return `<div class="chip" style="--chip:${esc(color)}">${esc(name)}</div>`;
  }

  _trendLine(a, fmt, t) {
    if (a.quality === "unavailable" || a.quality === "no_data") return "";
    const trend = a.trend || "unknown";
    const path = TREND_ICON[trend];
    const icon = path
      ? `<svg class="ticon ${trend}" viewBox="0 0 24 24"><path d="${path}"/></svg>` : "";
    let rate = "";
    if (Number.isFinite(a.rate)) {
      const shown = fmt(Math.abs(a.rate));
      const sign = Math.abs(a.rate) < 0.05 ? "±" : a.rate > 0 ? "+" : "−";
      rate = ` · ${sign}${Math.abs(a.rate) < 0.05 ? "0" : shown} ${unitOf(a)}/h`;
    }
    return `<div class="trend">${icon}<span>${esc(t[trend] || trend)}${rate}</span></div>`;
  }

  /** `afterIn`: the text follows "in", which German wants with "Tagen". */
  _duration(hours, t, fmt, afterIn = false) {
    if (!Number.isFinite(hours)) return "";
    if (hours < 1) return `${Math.max(1, Math.round(hours * 60))} ${t.min_u}`;
    if (hours < 48) {
      const h = Math.floor(hours);
      const m = Math.round((hours - h) * 60);
      return m ? `${h} ${t.h} ${m} ${t.min_u}` : `${h} ${t.h}`;
    }
    const d = hours / 24;
    return `${fmt(d, 0)} ${Math.round(d) === 1 ? t.day : afterIn ? t.days_in : t.days}`;
  }

  _nextLine(a, t, fmt) {
    if (!a.next_threshold || !Number.isFinite(a.hours_to_next)) return "";
    const th = (a.thresholds || []).find((x) => x.name === a.next_threshold);
    const dot = th ? `<span class="dot" style="background:${esc(th.color)}"></span>` : "";
    return `<div class="line">${dot}${esc(a.next_threshold)} ${t.in} <b>${esc(this._duration(a.hours_to_next, t, fmt, true))}</b></div>`;
  }

  _waterStats(a, level, hasLevel, fmt, t) {
    const big = hasLevel ? `${fmt(level)}<span class="unit">${esc(unitOf(a))}</span>` : "–";
    const extremes = [
      Number.isFinite(a.min_24h) ? `${t.min} ${fmt(a.min_24h)}` : "",
      Number.isFinite(a.max_24h) ? `${t.max} ${fmt(a.max_24h)}` : "",
      Number.isFinite(a.change_24h) ? `${t.change} ${a.change_24h > 0 ? "+" : ""}${fmt(a.change_24h)}` : "",
    ].filter(Boolean).join(" · ");
    return `
      <div class="big">${big}</div>
      ${this._trendLine(a, fmt, t)}
      ${this._nextLine(a, t, fmt)}
      ${extremes ? `<div class="small">${esc(extremes)} ${esc(unitOf(a))}</div>` : ""}`;
  }

  _tankStats(a, level, hasLevel, fmt, t) {
    const pct = Number.isFinite(a.percent) ? a.percent : null;
    const weight = isAmount(a);
    const big = pct !== null && !weight
      ? `${fmt(pct, 0)}<span class="unit">%</span>`
      : (hasLevel ? `${fmt(level, amountDigits(a, level))}<span class="unit">${esc(unitOf(a))}</span>` : "–");
    const lines = [];
    if (weight && pct !== null && Number.isFinite(a.reference_max)) {
      lines.push(`<div class="line"><b>${fmt(pct, 0)} %</b> ${t.of} ${fmt(a.reference_max)} ${esc(unitOf(a))}</div>`);
    } else if (Number.isFinite(a.volume)) {
      const cap = Number.isFinite(a.capacity) ? ` ${t.of} ${fmt(a.capacity, 0)} L` : "";
      lines.push(`<div class="line"><b>${fmt(a.volume, 0)} L</b>${cap}</div>`);
    } else if (pct !== null && hasLevel) {
      lines.push(`<div class="line">${fmt(level)} ${esc(unitOf(a))}</div>`);
    }
    if (Number.isFinite(a.days_left)) {
      lines.push(`<div class="line">${t.left} <b>${esc(this._duration(a.days_left * 24, t, fmt))}</b></div>`);
    }
    if (Number.isFinite(a.consumption)) {
      lines.push(`<div class="small">${fmt(a.consumption)} ${esc(amountUnit(a))} ${t.per_day}</div>`);
    }
    if (Number.isFinite(a.hours_to_full)) {
      lines.push(`<div class="line">${t.full_in} <b>${esc(this._duration(a.hours_to_full, t, fmt, true))}</b></div>`);
    }
    return `
      <div class="big">${big}</div>
      ${this._trendLine(a, fmt, t)}
      ${lines.join("")}
      ${this._nextLine(a, t, fmt)}`;
  }

  // -- water gauge --------------------------------------------------------------

  _waterRange(a, level) {
    const values = [a.reference_min, a.reference_max, a.min_24h, a.max_24h, level,
      ...(a.thresholds || []).map((x) => x.value)].filter(Number.isFinite);
    if (!values.length) return [0, 100];
    let lo = Math.min(...values);
    let hi = Math.max(...values);
    const span = Math.max(hi - lo, 10);
    lo -= span * 0.12;
    hi += span * 0.12;
    if (Number.isFinite(a.reference_min) && a.reference_min >= lo - span * 0.2) lo = Math.min(lo, a.reference_min);
    return [lo, hi];
  }

  _waterSvg(a, level, color) {
    const [lo, hi] = this._waterRange(a, level);
    const top = 12;
    const bottom = 208;
    const y = (v) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);
    const ly = Number.isFinite(level) ? Math.max(top, Math.min(bottom, y(level))) : bottom;

    // Gauge staff: alternating blocks like a real gauge board, labels at nice steps.
    const step = niceStep((hi - lo) / 6);
    let ticks = "";
    for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) {
      const ty = y(v);
      ticks += `<line x1="8" x2="30" y1="${ty}" y2="${ty}" class="tick"/>`
        + `<text x="34" y="${ty + 3}" class="tlabel">${Math.round(v)}</text>`;
      const half = y(v + step / 2);
      if (half > top) ticks += `<line x1="8" x2="18" y1="${half}" y2="${half}" class="tick minor"/>`;
    }
    const lines = (a.thresholds || []).map((th) => {
      const ty = y(th.value);
      if (ty < top - 1 || ty > bottom + 1) return "";
      return hoverLine(this._thrTip(th, a), 6, ty, 158, ty,
        `<line x1="54" x2="152" y1="${ty}" y2="${ty}" stroke="${esc(th.color)}" class="thr gthr ${th.active ? "on" : ""}"/>`
        + `<line x1="24" x2="32" y1="${ty}" y2="${ty}" stroke="${esc(th.color)}" class="smark"/>`
        + `<polygon points="152,${ty} 158,${ty - 4} 158,${ty + 4}" fill="${esc(th.color)}"/>`);
    }).join("");
    return `
      <svg viewBox="0 0 160 220" class="gauge" aria-hidden="true">
        <defs>
          <linearGradient id="lwWater" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stop-color="${esc(color)}" stop-opacity="0.85"/>
            <stop offset="1" stop-color="${esc(color)}" stop-opacity="0.45"/>
          </linearGradient>
          <clipPath id="lwBasin"><rect x="54" y="${top}" width="98" height="${bottom - top}" rx="4"/></clipPath>
        </defs>
        <rect x="54" y="${top}" width="98" height="${bottom - top}" rx="4" class="basin"/>
        <g clip-path="url(#lwBasin)">
          ${this._fillShape(a, ly, 54, 98, bottom, "url(#lwWater)")}
        </g>
        <rect x="6" y="${top}" width="26" height="${bottom - top}" rx="2" class="staff"/>
        ${ticks}
        ${lines}
        ${hoverLine(this._levelTip(a, level), 2, ly, 54, ly, `<line x1="6" x2="32" y1="${ly}" y2="${ly}" class="lread"/>`)}
      </svg>`;
  }

  // -- tank ---------------------------------------------------------------------

  _tankSvg(a, level, color) {
    const topH = Number.isFinite(a.top) && a.top > 0 ? a.top
      : Math.max(level || 0, ...(a.thresholds || []).map((x) => x.value), 1) * 1.1;
    // A tank in % reports its content; in a horizontal cylinder that is not
    // the fill height, so draw at the height that holds that share.
    const byVolume = unitOf(a) === "%" && a.shape === "horizontal_cylinder";
    const frac = (v) => {
      const f = clamp01(v / topH);
      return byVolume ? heightForVolume(f) : f;
    };
    let outline;
    let box;
    if (a.shape === "horizontal_cylinder") {
      box = { x: 44, y: 40, w: 140, h: 140 };
      outline = `<circle cx="114" cy="110" r="70"/>`;
    } else if (a.shape === "vertical_cylinder") {
      box = { x: 45, y: 24, w: 110, h: 180 };
      outline = `<path d="M45 34 a55 10 0 0 1 110 0 V194 a55 10 0 0 1 -110 0 Z"/>`;
    } else {
      box = { x: 40, y: 20, w: 120, h: 186 };
      outline = `<rect x="40" y="20" width="120" height="186" rx="8"/>`;
    }
    const y = (v) => box.y + box.h * (1 - frac(v));
    const ly = Number.isFinite(level) ? y(level) : box.y + box.h;
    const lines = (a.thresholds || []).map((th) => {
      const ty = y(th.value);
      return hoverLine(this._thrTip(th, a), box.x - 2, ty, box.x + box.w + 8, ty,
        `<line x1="${box.x - 2}" x2="${box.x + box.w + 8}" y1="${ty}" y2="${ty}" stroke="${esc(th.color)}" class="thr ${th.active ? "on" : ""}"/>`);
    }).join("");
    // Scale beside the tank, in the unit of the level (cm or %).
    const step = niceStep(topH / 5);
    let scale = `<line x1="${box.x - 6}" x2="${box.x - 6}" y1="${box.y}" y2="${box.y + box.h}" class="tick minor"/>`;
    for (let v = 0; v <= topH + step * 0.01; v += step) {
      const ty = y(v);
      scale += `<line x1="${box.x - 10}" x2="${box.x - 6}" y1="${ty}" y2="${ty}" class="tick"/>`
        + `<text x="${box.x - 13}" y="${ty + 3}" text-anchor="end" class="tlabel">${Math.round(v)}</text>`;
      const half = y(v + step / 2);
      if (v + step / 2 <= topH) scale += `<line x1="${box.x - 8}" x2="${box.x - 6}" y1="${half}" y2="${half}" class="tick minor"/>`;
    }
    scale += `<text x="${box.x - 13}" y="${box.y - 8}" text-anchor="end" class="tlabel">${esc(unitOf(a))}</text>`;
    return `
      <svg viewBox="0 0 200 220" class="tank" aria-hidden="true">
        <defs>
          <linearGradient id="lwFill" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stop-color="${esc(color)}" stop-opacity="0.95"/>
            <stop offset="0.5" stop-color="${esc(color)}" stop-opacity="0.7"/>
            <stop offset="1" stop-color="${esc(color)}" stop-opacity="0.9"/>
          </linearGradient>
          <clipPath id="lwTank">${outline}</clipPath>
        </defs>
        <g class="shell">${outline}</g>
        <g clip-path="url(#lwTank)">
          ${this._fillShape(a, ly, box.x, box.w, box.y + box.h + 12, "url(#lwFill)")}
        </g>
        ${scale}
        ${lines}
        <g class="rim">${outline}</g>
      </svg>`;
  }

}

const NORMAL_ZONE = "#26a69a";

const EDITOR_STYLE = `<style>
  .headright { display: flex; align-items: center; gap: 4px; flex: none; }
  .edit { border: none; background: none; padding: 4px; margin: -4px -6px -4px 0; border-radius: 50%;
    color: var(--secondary-text-color); cursor: pointer; display: flex; }
  .edit:hover { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
  .mdi { width: 20px; height: 20px; fill: currentColor; display: block; }
  dialog { border: none; padding: 0; border-radius: 20px; width: min(600px, calc(100vw - 24px));
    max-height: calc(100vh - 48px); background: var(--card-background-color, #fff); color: var(--primary-text-color);
    box-shadow: 0 12px 40px rgba(0,0,0,.3); font-family: var(--paper-font-body1_-_font-family, inherit); }
  dialog::backdrop { background: rgba(0,0,0,.45); }
  .dlg { padding: 20px; display: flex; flex-direction: column; gap: 12px; }
  .dhead { display: flex; justify-content: space-between; align-items: flex-start; }
  .dtitle { font-size: 1.25em; font-weight: 500; }
  .dsub { color: var(--secondary-text-color); font-size: 0.9em; }
  .pvlabel { font-size: 0.75em; text-transform: uppercase; letter-spacing: .06em; color: var(--secondary-text-color); margin-bottom: -6px; }
  .pv { padding: 2px 4px; }
  .rows { display: flex; flex-direction: column; gap: 8px; }
  .row { border: 1px solid var(--divider-color, #e0e0e0); border-left: 4px solid var(--th); border-radius: 12px;
    padding: 8px 8px 8px 10px; background: color-mix(in srgb, var(--th) 5%, transparent); }
  .main { display: flex; align-items: center; gap: 6px; }
  .swatch { width: 28px; height: 28px; padding: 0; border: none; border-radius: 50%; background: none; cursor: pointer; flex: none; }
  .swatch::-webkit-color-swatch-wrapper { padding: 0; }
  .swatch::-webkit-color-swatch { border: 2px solid var(--card-background-color, #fff); border-radius: 50%;
    box-shadow: 0 0 0 1px var(--divider-color, #ccc); }
  .swatch::-moz-color-swatch { border: none; border-radius: 50%; }
  .dlg input[type=text], .dlg input[type=number], .dlg textarea { font: inherit; color: inherit; background: transparent;
    border: 1px solid var(--divider-color, #ccc); border-radius: 8px; padding: 6px 8px; min-width: 0; box-sizing: border-box; }
  .dlg input:focus, .dlg textarea:focus { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: -1px; border-color: transparent; }
  .name { flex: 1; }
  .num { display: inline-flex; align-items: center; gap: 4px; }
  .num input { width: 80px; text-align: right; }
  .num em { font-style: normal; color: var(--secondary-text-color); font-size: 0.85em; }
  .seg { display: inline-flex; border: 1px solid var(--divider-color, #ccc); border-radius: 8px; overflow: hidden; flex: none; }
  .seg button { border: none; background: none; color: var(--secondary-text-color); padding: 5px 9px; cursor: pointer; font: inherit; }
  .seg button.on { background: var(--th); color: #fff; }
  .ib { border: none; background: none; color: var(--secondary-text-color); padding: 5px; border-radius: 50%; cursor: pointer; display: flex; flex: none; }
  .ib:hover { background: color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
  .ib.bell { color: var(--th); }
  .ib.bell.off { opacity: .35; }
  .ib.del:hover { color: var(--error-color, #db4437); }
  .mdi.up { transform: rotate(180deg); }
  .details { display: flex; flex-direction: column; gap: 10px; padding: 10px 4px 4px 34px; }
  .fld { display: flex; flex-direction: column; gap: 4px; font-size: 0.9em; }
  .fld > span:first-child { color: var(--secondary-text-color); }
  .fld small, .hint { color: var(--secondary-text-color); font-size: 0.8em; }
  .tg { display: flex; flex-direction: column; gap: 6px; }
  .tsel { display: flex; flex-wrap: wrap; gap: 6px; min-height: 26px; align-items: center; }
  .tchip { display: inline-flex; align-items: center; gap: 4px; border: 1px solid var(--th); border-radius: 14px;
    background: color-mix(in srgb, var(--th) 14%, transparent); color: var(--primary-text-color);
    padding: 3px 6px 3px 10px; font: inherit; font-size: 0.85em; cursor: pointer; }
  .tchip ha-icon { --mdc-icon-size: 14px; opacity: .7; }
  .tchip:hover ha-icon { opacity: 1; }
  .tsearch { font: inherit; font-size: 0.9em; padding: 6px 10px; border-radius: 8px; color: var(--primary-text-color);
    border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, transparent); }
  .tlist { border: 1px solid var(--divider-color, #ccc); border-radius: 8px; padding: 4px 0; }
  .tlist.scroll { max-height: 240px; overflow-y: auto; }
  .tgh { font-size: 0.75em; text-transform: uppercase; letter-spacing: .05em; color: var(--secondary-text-color);
    padding: 6px 10px 2px; }
  .trow { display: flex; align-items: center; gap: 8px; padding: 4px 10px; cursor: pointer; font-size: 0.9em; min-width: 0; }
  .trow:hover { background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .trow input { accent-color: var(--th); margin: 0; flex: none; }
  .tn { flex: none; max-width: 60%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .ts { flex: 1; min-width: 0; color: var(--secondary-text-color); font-size: 0.85em; overflow: hidden;
    text-overflow: ellipsis; white-space: nowrap; text-align: right; }
  .tlist .tnone { padding: 6px 10px; }
  .ttest { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .tbtn { display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--th); color: var(--primary-text-color);
    background: color-mix(in srgb, var(--th) 10%, transparent); border-radius: 8px; padding: 5px 12px; font: inherit;
    font-size: 0.9em; cursor: pointer; flex: none; }
  .tbtn:hover { background: color-mix(in srgb, var(--th) 22%, transparent); }
  .tbtn ha-icon { --mdc-icon-size: 16px; }
  .tres { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
  .tres small { color: var(--secondary-text-color); font-size: 0.8em; }
  .tres .good { color: var(--success-color, #43a047); }
  .tres .bad { color: var(--error-color, #db4437); }
  [hidden] { display: none !important; }
  .sw { display: flex; align-items: center; gap: 10px; cursor: pointer; font-size: 0.9em; }
  .sw input { position: absolute; opacity: 0; pointer-events: none; }
  .track { width: 34px; height: 20px; border-radius: 10px; background: var(--divider-color, #ccc); position: relative; flex: none; transition: background .2s; }
  .track::after { content: ""; position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: transform .2s; box-shadow: 0 1px 2px rgba(0,0,0,.3); }
  .sw input:checked + .track { background: var(--th); }
  .sw input:checked + .track::after { transform: translateX(14px); }
  .sw input:focus-visible + .track { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
  .add { display: flex; align-items: center; justify-content: center; gap: 6px; border: 1px dashed var(--divider-color, #bbb);
    border-radius: 12px; background: none; color: var(--primary-color, #03a9f4); padding: 10px; cursor: pointer; font: inherit; }
  .add:hover { background: color-mix(in srgb, var(--primary-color, #03a9f4) 6%, transparent); }
  .empty { color: var(--secondary-text-color); text-align: center; padding: 12px; }
  .err { color: var(--error-color, #db4437); font-size: 0.9em; }
  .dfoot { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
  .btn { font: inherit; font-weight: 500; border-radius: 18px; padding: 8px 18px; cursor: pointer; border: 1px solid var(--divider-color, #ccc);
    background: none; color: var(--primary-color, #03a9f4); }
  .btn.primary { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); border-color: transparent; }
  .btn[disabled] { opacity: .6; cursor: default; }
  @media (max-width: 480px) {
    .main { flex-wrap: wrap; }
    .name { flex-basis: calc(100% - 40px); }
    .details { padding-left: 4px; }
  }
</style>`;

/** A line with a tooltip and a wider invisible strip that is easy to hover. */
function hoverLine(tip, x1, y1, x2, y2, visible) {
  return `<g class="hov"><title>${esc(tip)}</title>`
    + `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="hit"/>${visible}</g>`;
}

/** Unit of an amount per day: litres for a tank in cm, else the level's unit. */
function amountUnit(a) {
  const unit = unitOf(a);
  return unit === "cm" ? "L" : unit;
}

function unitOf(a) {
  return (a && a.unit) || "cm";
}

/** A level that is an amount (kg, L): shown as such, with % of the top beside it. */
function isAmount(a) {
  return ["kg", "L"].includes(unitOf(a));
}

/** Litres in the hundreds need no decimals. */
function amountDigits(a, value) {
  return unitOf(a) === "L" && Math.abs(value) >= 100 ? 0 : 1;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0));
}

/** Filled cross-section of a horizontal cylinder of diameter d up to height h. */
function segmentArea(d, h) {
  const r = d / 2;
  const hh = Math.max(0, Math.min(d, h));
  return r * r * Math.acos((r - hh) / r) - (r - hh) * Math.sqrt(Math.max(0, 2 * r * hh - hh * hh));
}

/** The stage that would be active at value v (hysteresis ignored), or null. */
function stageAt(ths, v) {
  const above = ths.filter((x) => x.direction === "above" && v >= x.value);
  if (above.length) return above.reduce((m, x) => (x.value > m.value ? x : m));
  const below = ths.filter((x) => x.direction === "below" && v <= x.value);
  if (below.length) return below.reduce((m, x) => (x.value < m.value ? x : m));
  return null;
}

/** Fill height (0-1) of a horizontal cylinder that holds the share f (0-1). */
function heightForVolume(f) {
  const full = Math.PI / 4; // cross-section of diameter 1
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 30; i += 1) {
    const mid = (lo + hi) / 2;
    if (segmentArea(1, mid) / full < f) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Color of the stage that would be active at value v (hysteresis ignored). */
function stageColorAt(ths, v, normal) {
  const above = ths.filter((x) => x.direction === "above" && v >= x.value);
  if (above.length) return above.reduce((m, x) => (x.value > m.value ? x : m)).color;
  const below = ths.filter((x) => x.direction === "below" && v <= x.value);
  if (below.length) return below.reduce((m, x) => (x.value < m.value ? x : m)).color;
  return normal;
}

function niceStep(raw) {
  const pow = 10 ** Math.floor(Math.log10(Math.max(raw, 1e-6)));
  const n = raw / pow;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow;
}

const WAVE_A_SECONDS = 3.6;
const WAVE_B_SECONDS = 6;
const BOB_SECONDS = 3.8;

/**
 * Water body from `surface` down to `bottom`: a taller, slower swell behind,
 * a quicker wave in front with a light crest, both drifting in opposite
 * directions. Each drifts by exactly one wavelength, so the loop is seamless.
 */
/**
 * A heap of granules from `surface` down to `bottom`: a slightly uneven top
 * and a dotted texture, without motion.
 */
function granules(surface, x, width, bottom, fill) {
  let d = `M${x - 4} ${surface + 1.5}`;
  const step = 9;
  for (let i = 0, px = x - 4; px < x + width + 4; i += 1, px += step) {
    // Fixed bumps, so the surface does not change between updates.
    const bump = [1.8, -1.2, 2.4, -0.6, 1.2, -2, 0.8][i % 7];
    d += ` Q${px + step / 2} ${surface + bump} ${px + step} ${surface + (i % 2 ? 1 : -0.5)}`;
  }
  d += ` V${bottom} H${x - 4} Z`;
  return `
    <defs><pattern id="lwGrain" width="7" height="7" patternUnits="userSpaceOnUse">
      <circle cx="1.8" cy="2" r="1.1" fill="#000" opacity="0.16"/>
      <circle cx="5.2" cy="5.4" r="0.9" fill="#000" opacity="0.12"/>
      <circle cx="5.6" cy="1.4" r="0.7" fill="#fff" opacity="0.35"/>
      <circle cx="1.6" cy="5.8" r="0.6" fill="#fff" opacity="0.3"/>
    </pattern></defs>
    <path d="${d}" fill="${fill}"/>
    <path d="${d}" fill="url(#lwGrain)"/>
    <path d="${d.split(" V")[0]}" class="grainedge"/>`;
}

/** Sort the notify targets into groups with a readable name each. */
function groupTargets(targets, hass, t) {
  const devices = Object.values(hass?.devices || {});
  const slug = (v) => String(v || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  const pretty = (v) => {
    const words = v.replace(/_/g, " ").trim();
    return words.charAt(0).toUpperCase() + words.slice(1);
  };
  const groups = { ha: [], app: [], entity: [], service: [] };
  for (const [id, label] of Object.entries(targets || {})) {
    if (id === "persistent_notification") {
      groups.ha.push({ id, name: t.t_persistent, sub: "persistent_notification" });
    } else if (id.startsWith("entity:")) {
      const eid = id.slice(7);
      const name = hass?.states?.[eid]?.attributes?.friendly_name || String(label).replace(/\s*\([^)]*\)$/, "");
      groups.entity.push({ id, name, sub: eid });
    } else {
      const service = id.startsWith("service:") ? id.slice(8) : id;
      const app = service.match(/^mobile_app_(.+)$/);
      if (app) {
        const device = devices.find((d) => slug(d.name_by_user || d.name) === app[1] || slug(d.name) === app[1]);
        groups.app.push({ id, name: device?.name_by_user || device?.name || pretty(app[1]), sub: `notify.${service}` });
      } else {
        groups.service.push({ id, name: pretty(service), sub: `notify.${service}` });
      }
    }
  }
  const byName = (x, y) => x.name.localeCompare(y.name);
  return [["ha", t.g_ha], ["app", t.g_app], ["entity", t.g_entity], ["service", t.g_service]]
    .filter(([k]) => groups[k].length)
    .map(([k, title]) => ({ title, items: groups[k].sort(byName) }));
}

function filterTargets(box, query) {
  if (!box) return;
  const q = query.trim().toLowerCase();
  let shown = 0;
  for (const grp of box.querySelectorAll(".tgrp")) {
    let any = false;
    for (const row of grp.querySelectorAll(".trow")) {
      const hit = !q || row.dataset.q.includes(q);
      row.hidden = !hit;
      any ||= hit;
      if (hit) shown += 1;
    }
    grp.hidden = !any;
  }
  const none = box.querySelector(".tnone");
  if (none) none.hidden = shown > 0;
}

/**
 * The history as a soft curve instead of steps. A gauge in whole cm draws
 * stairs; here each step becomes a point in its middle, single zigzags
 * (143, 144, 143) are evened out a little, and a monotone cubic joins the
 * points, so the curve never swings past the readings.
 */
function smoothCurve(pts, t0, now, level, x, y) {
  const knots = pts.map((p, i) => {
    const end = i + 1 < pts.length ? pts[i + 1].t : now;
    const t = i === 0 ? Math.max(p.t, t0) : (Math.max(p.t, t0) + end) / 2;
    return { t, v: p.v };
  });
  knots.push({ t: now, v: level ?? pts[pts.length - 1].v });
  const vs = knots.map((k, i) => (i === 0 || i === knots.length - 1
    ? k.v : (knots[i - 1].v + 2 * k.v + knots[i + 1].v) / 4));
  const X = [];
  const Y = [];
  knots.forEach((k, i) => {
    const px = Math.max(0, x(k.t));
    if (X.length && px - X[X.length - 1] < 0.5) { Y[Y.length - 1] = y(vs[i]); return; }
    X.push(px);
    Y.push(y(vs[i]));
  });
  const n = X.length;
  if (n < 2) return { d: `M${X[0].toFixed(1)} ${Y[0].toFixed(1)}`, X, Y, m: [0] };
  const dx = [];
  const sl = [];
  for (let i = 0; i < n - 1; i += 1) {
    dx.push(X[i + 1] - X[i]);
    sl.push((Y[i + 1] - Y[i]) / dx[i]);
  }
  // Fritsch-Carlson tangents: flat at turning points, so no overshoot.
  const m = [sl[0]];
  for (let i = 1; i < n - 1; i += 1) {
    m.push(sl[i - 1] * sl[i] <= 0 ? 0
      : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / sl[i - 1] + (dx[i] + 2 * dx[i - 1]) / sl[i]));
  }
  m.push(sl[n - 2]);
  let d = `M${X[0].toFixed(1)} ${Y[0].toFixed(1)}`;
  for (let i = 0; i < n - 1; i += 1) {
    const h = dx[i] / 3;
    d += ` C${(X[i] + h).toFixed(1)} ${(Y[i] + m[i] * h).toFixed(1)} ${(X[i + 1] - h).toFixed(1)} ${(Y[i + 1] - m[i + 1] * h).toFixed(1)} ${X[i + 1].toFixed(1)} ${Y[i + 1].toFixed(1)}`;
  }
  return { d, X, Y, m };
}

/** Height of the smooth curve at chart position px. */
function curveY(curve, px) {
  const { X, Y, m } = curve;
  if (!X.length) return null;
  if (px <= X[0]) return Y[0];
  for (let i = 0; i < X.length - 1; i += 1) {
    if (px <= X[i + 1]) {
      const h = X[i + 1] - X[i];
      const u = (px - X[i]) / h;
      const u2 = u * u;
      const u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * Y[i] + (u3 - 2 * u2 + u) * h * m[i]
        + (-2 * u3 + 3 * u2) * Y[i + 1] + (u3 - u2) * h * m[i + 1];
    }
  }
  return Y[Y.length - 1];
}

function waves(surface, x, width, bottom, fill) {
  const crest = (len, amp, lift) => {
    let d = `M${x - len * 2} ${surface - lift}`;
    for (let i = -2; i * len < width + len * 2; i += 1) {
      d += ` q${len / 4} ${-amp} ${len / 2} 0 t${len / 2} 0`;
    }
    return d;
  };
  const body = (len, amp, lift) => `${crest(len, amp, lift)} V${bottom} H${x - len * 2} Z`;
  // The card is rebuilt on every new reading. A negative delay taken from the
  // clock starts each wave where it would be anyway, so it never jumps back.
  const phase = (seconds) => `animation-delay:-${((performance.now() / 1000) % seconds).toFixed(3)}s`;
  const a = phase(WAVE_A_SECONDS);
  return `
    <g class="bob" style="${phase(BOB_SECONDS)}"><path d="${body(70, 8.5, 2.5)}" fill="${fill}" class="wave b" style="--len:70px;${phase(WAVE_B_SECONDS)}" opacity="0.5"/></g>
    <path d="${body(50, 6.5, 0)}" fill="${fill}" class="wave a" style="--len:50px;${a}"/>
    <path d="${crest(50, 6.5, 0)}" class="wave a crest" style="--len:50px;${a}"/>`;
}

const STYLE = `<style>
  :host { display: block; height: 100%; }
  #card { height: 100%; }
  ha-card { padding: 16px; cursor: pointer; overflow: hidden; height: 100%; box-sizing: border-box;
    display: flex; flex-direction: column; gap: 8px; }
  .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .title { font-size: 1.15em; font-weight: 500; color: var(--primary-text-color);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .chip { flex: none; font-size: 0.85em; font-weight: 500; padding: 3px 10px; border-radius: 12px;
    color: var(--chip); background: color-mix(in srgb, var(--chip) 15%, transparent);
    border: 1px solid color-mix(in srgb, var(--chip) 40%, transparent); }
  .body { display: flex; gap: 16px; align-items: center; flex: 1; min-height: 0; }
  .body.dim { opacity: 0.55; filter: grayscale(0.6); }
  .visual { flex: 0 0 42%; max-width: 180px; align-self: stretch; display: flex; align-items: center; }
  .visual svg { width: 100%; height: auto; max-height: 220px; }
  .stats { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
  .big { font-size: 2.6em; font-weight: 400; line-height: 1; color: var(--primary-text-color); }
  .unit { font-size: 0.45em; margin-left: 4px; color: var(--secondary-text-color); }
  .trend { display: flex; align-items: center; gap: 6px; color: var(--secondary-text-color); }
  .ticon { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.2;
    stroke-linecap: round; stroke-linejoin: round; flex: none; }
  .ticon.rising { color: var(--lw-color); }
  .ticon.falling { color: var(--lw-color); }
  .line { color: var(--primary-text-color); line-height: 1.35; }
  .line b { font-weight: 500; white-space: nowrap; }
  .small { font-size: 0.85em; color: var(--secondary-text-color); }
  .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px;
    vertical-align: 1px; }
  .quality { font-size: 0.85em; color: var(--warning-color, #ff9800); }
  .warn { color: var(--error-color, #db4437); }
  .basin { fill: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    stroke: var(--divider-color, #ccc); }
  .staff { fill: var(--card-background-color, #fff); stroke: var(--secondary-text-color); stroke-width: 1; }
  .tick { stroke: var(--primary-text-color); stroke-width: 1.4; }
  .tick.minor { stroke-width: 1; opacity: 0.6; }
  .tlabel { font-size: 9px; fill: var(--secondary-text-color); }
  .thr { stroke-width: 1.5; stroke-dasharray: 4 3; opacity: 0.75; }
  .thr.on { stroke-dasharray: none; stroke-width: 2; opacity: 1; }
  .surface { stroke: var(--lw-color); stroke-width: 1.5; opacity: 0.9; }
  .gthr { opacity: 0.4; stroke-width: 1; }
  .gthr.on { opacity: 0.85; stroke-width: 1.5; }
  .smark { stroke-width: 3.5; stroke-linecap: round; }
  .lread { stroke: var(--lw-color); stroke-width: 4; stroke-linecap: round; }
  .shell * { fill: color-mix(in srgb, var(--primary-text-color) 5%, transparent); }
  .rim * { fill: none; stroke: var(--secondary-text-color); stroke-width: 2; }
  .wave { transition: d 0.8s ease; }
  .wave.a { animation: lw-drift ${WAVE_A_SECONDS}s linear infinite; }
  .wave.b { animation: lw-drift ${WAVE_B_SECONDS}s linear infinite reverse; }
  .grainedge { fill: none; stroke: #fff; stroke-opacity: 0.45; stroke-width: 1.2; }
  .wave.crest { fill: none; stroke: #fff; stroke-opacity: 0.4; stroke-width: 1.75; }
  .bob { animation: lw-bob ${BOB_SECONDS}s ease-in-out infinite; }
  @keyframes lw-drift { from { transform: translateX(0); } to { transform: translateX(var(--len, 40px)); } }
  @keyframes lw-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(2.5px); } }
  .fc { display: flex; flex-direction: column; gap: 6px; }
  .fc.dim, .cbox.dim { opacity: 0.55; filter: grayscale(0.6); }
  .valrow { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
  .zones { width: 100%; height: auto; display: block; overflow: visible; }
  .zl { font-size: 9px; fill: var(--secondary-text-color); }
  .zoneoff { opacity: 0.85; }
  .zone { cursor: help; }
  .hov { cursor: help; }
  .hov .hit { stroke: transparent; stroke-width: 10; pointer-events: stroke; vector-effect: non-scaling-stroke; }
  .hov:hover .thr { opacity: 1; stroke-width: 2.5; }
  .zone .zfill { transition: opacity .15s, filter .15s; }
  .zone:hover .zfill { opacity: 1; filter: brightness(1.15); }
  .mark { stroke: var(--primary-text-color); stroke-width: 2; }
  .markfill { fill: var(--primary-text-color); }
  .proj { stroke: var(--primary-text-color); stroke-width: 1.5; stroke-dasharray: 3 2; }
  .projdot { fill: var(--card-background-color, #fff); stroke: var(--primary-text-color); stroke-width: 1.5; }
  .chartwrap { position: relative; }
  .chart { width: 100%; height: auto; display: block; overflow: visible; }
  .cl { font-size: 15px; fill: var(--secondary-text-color); }
  .crossline { stroke: var(--secondary-text-color); stroke-width: 1; stroke-dasharray: 3 3; }
  .crossdot { fill: var(--card-background-color, #fff); stroke-width: 2.5; }
  .chit { cursor: crosshair; touch-action: pan-y; }
  .ctip { position: absolute; pointer-events: none; z-index: 2; white-space: nowrap; font-size: 13px; line-height: 1.45;
    background: var(--card-background-color, #fff); color: var(--primary-text-color);
    border: 1px solid var(--divider-color, #ccc); border-radius: 8px; padding: 5px 9px;
    box-shadow: 0 2px 8px rgba(0,0,0,.25); }
  .ctip b { font-weight: 500; font-size: 1.1em; }
  .ctime { color: var(--secondary-text-color); font-size: 0.9em; }
  .projline { stroke-width: 2.2; stroke-dasharray: 6 5; }
  .nowline { stroke: var(--divider-color, #ccc); stroke-width: 1; }
  .ringsvg { flex: 0 0 120px; width: 120px; height: 120px; }
  .ringbg { fill: none; stroke: var(--divider-color, #e0e0e0); stroke-width: 12; }
  .ringval { font-size: 22px; font-weight: 500; fill: var(--primary-text-color); }
  ha-card.compact { padding: 12px; }
  .cbox { display: flex; gap: 12px; height: 100%; align-items: stretch; }
  .cbar { width: 10px; border-radius: 5px; background: var(--divider-color, #e0e0e0); position: relative;
    overflow: hidden; flex: none; }
  .cbar div { position: absolute; left: 0; right: 0; bottom: 0; transition: height 0.8s ease; }
  .cwrap { position: relative; display: flex; flex: none; padding-right: 7px; }
  .cmark { position: absolute; left: -3px; width: 20px; height: 3px; margin-bottom: -1.5px; border-radius: 2px;
    background: var(--m); opacity: .85; cursor: help; }
  .cmark::after { content: ""; position: absolute; inset: -5px 0; }
  .cmark.on { height: 4px; opacity: 1; box-shadow: 0 0 0 1px var(--card-background-color, #fff); }
  .cinfo { min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .cinfo { flex: 1; }
  .ctop { display: flex; align-items: flex-start; gap: 4px; min-width: 0; }
  .ctop .ctitle { flex: 1; min-width: 0; }
  .ctop .edit { margin: -5px -8px -5px 0; padding: 3px; flex: none; }
  .ctop .edit .mdi { width: 16px; height: 16px; }
  .ctitle { font-size: 0.9em; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden;
    text-overflow: ellipsis; }
  .cval { font-size: 1.7em; font-weight: 500; line-height: 1.1; color: var(--primary-text-color); }
  .cstage { font-size: 0.85em; color: var(--secondary-text-color); }
  .chint { display: flex; align-items: center; gap: 4px; font-size: 0.85em; color: var(--secondary-text-color); }
  .chint .ticon { width: 16px; height: 16px; }
  .chint { min-width: 0; }
  .chint { align-items: flex-start; }
  .chint span { min-width: 0; overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical;
    -webkit-line-clamp: 2; line-clamp: 2; line-height: 1.3; }
  .chint .ticon { flex: none; margin-top: 1px; }
</style>`;

customElements.define("level-watch-card", LevelWatchCard);

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "level-watch-card")) {
  window.customCards.push({
    type: "level-watch-card",
    name: "Level Watch",
    description: "Wasserpegel oder Tank mit Schwellen, Tendenz und Prognose",
    preview: true,
    documentationURL: "https://github.com/berwil84afk/ha-level-watch",
  });
}

console.info(`%c LEVEL-WATCH-CARD %c ${CARD_VERSION} `, "background:#2b8fd6;color:#fff", "");
