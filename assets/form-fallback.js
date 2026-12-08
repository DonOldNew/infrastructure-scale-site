/* Statisch-Hosting-Netz: ohne Server-Funktion (/_serverFn/) würden Kontakt- und
   Bestellformular ins Leere laufen. Dieses Skript fängt den Absendeversuch ab,
   baut eine vorbefüllte E-Mail an info@infrastructure-scale.com und meldet das
   sichtbar. Entfernen, sobald die Seite wieder auf einem Server mit
   Server-Funktionen läuft (dann auch diese <script>-Zeile aus der HTML nehmen). */
(function () {
  var MAIL = "info@infrastructure-scale.com";
  var LABEL = {
    contact: "Website enquiry",
    order: "Account order request"
  };

  function kind() {
    return location.pathname.indexOf("/order") === 0 ? "order" : "contact";
  }

  function collect(form) {
    var out = [], seen = {};
    var els = form.querySelectorAll("input, textarea, select");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.type === "hidden" || el.disabled) continue;
      var name = el.name || el.getAttribute("aria-label") || el.placeholder || el.id || "";
      var val = "";
      if (el.type === "checkbox" || el.type === "radio") {
        if (!el.checked) continue;
        val = el.value || "yes";
      } else {
        val = (el.value || "").trim();
      }
      if (!val) continue;
      var key = name || "field";
      if (seen[key]) { key = key + " (" + (++seen[key]) + ")"; } else { seen[name || "field"] = 1; }
      out.push(key + ": " + val);
    }
    return out;
  }

  function notice(form, text) {
    var id = "static-form-notice";
    var box = document.getElementById(id);
    if (!box) {
      box = document.createElement("p");
      box.id = id;
      box.setAttribute("role", "status");
      box.style.cssText =
        "margin-top:1rem;padding:.85rem 1rem;border:1px solid currentColor;" +
        "font-size:.875rem;line-height:1.5;opacity:.95";
      form.appendChild(box);
    }
    box.textContent = text;
  }

  document.addEventListener("submit", function (ev) {
    var form = ev.target;
    if (!form || form.tagName !== "FORM") return;
    var fields = collect(form);
    if (!fields.length) return; // leeres Formular: normale Validierung laufen lassen

    ev.preventDefault();
    ev.stopImmediatePropagation();

    var subject = LABEL[kind()];
    var body = fields.join("\n") + "\n\nSent from " + location.href;
    var href = "mailto:" + MAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    notice(form, "Your email app is opening with these details filled in — press send and we will reply from " + MAIL + ".");
    window.__formFallbackLast = { subject: subject, body: body, href: href };
    (window.__formFallbackDeliver || function (h) { window.location.href = h; })(href);
  }, true); // Capture-Phase: läuft vor React
})();
