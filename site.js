(function () {
  var saved = localStorage.getItem("tingvagt-lang");
  var lang = saved === "en" ? "en" : "da";
  function apply(next) {
    lang = next;
    document.documentElement.lang = lang;
    localStorage.setItem("tingvagt-lang", lang);
  }
  apply(lang);
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-lang]");
    if (button) apply(button.getAttribute("data-lang"));
  });
})();
