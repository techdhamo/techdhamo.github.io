/* Checked Picks festival theme switch. Reads schedule.json; inside an enabled window (Asia/Kolkata date)
   it swaps the logo and shows that festival's banner. Outside every window the base page shows unchanged.
   Preview any theme: ?theme=<id>. Turn one off: set "enabled": false in schedule.json. */
(function () {
  var base = document.currentScript.src.replace(/theme\.js.*$/, "");
  var today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date()); // YYYY-MM-DD
  var force = new URLSearchParams(location.search).get("theme");
  fetch(base + "schedule.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (cfg) {
    var row = cfg.schedule.filter(function (s) {
      return force ? s.id === force : (s.enabled && s.start <= today && today <= s.end);
    })[0];
    if (!row) return;
    var dir = base + row.id + "/", img = new Image();
    img.onload = function () {               // apply only when this theme's assets are published
      var logo = document.querySelector(".ph-id img");
      if (logo && !row.respectful) { logo.src = img.src; logo.alt = "Checked Picks logo, " + row.id.replace(/-/g, " ") + " theme"; }
      var hero = document.querySelector("header.hero");
      if (!hero) return;
      var dark = document.documentElement.style.colorScheme !== "light";
      var p = document.createElement("div");
      p.className = "wrap"; p.style.cssText = "margin-top:20px";
      p.innerHTML = '<img src="' + dir + (dark ? "banner-dark.jpg" : "banner-light.jpg") +
        '" alt="Checked Picks ' + row.id.replace(/-/g, " ") + ' greeting" style="width:100%;max-width:900px;border-radius:14px;display:block">';
      hero.appendChild(p);
      document.documentElement.dataset.festival = row.id;
    };
    img.src = dir + "logo.png";
  }).catch(function () {});
})();
