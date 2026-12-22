// Runs on the link pages (/e/, /hi/, /add/). The part of a link after the # names an event
// or a person. A browser never sends that part to a server, and this script doesn't either:
// it reads it here, on the device, to build the button that opens Spooder.
(function () {
  // The App Store page, once there is one. Empty shows "Coming soon to iPhone".
  var STORE = "";

  var kinds = {
    // An event id: the first 16 characters of its host's key, a dash and a UUID.
    event: {
      shape: /^[0-9a-fA-F]{16}-[0-9a-fA-F]{8}(-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$/,
      open: "spooder://event?id="
    },
    // A friend code: spdr- and groups of hex.
    hi: { shape: /^spdr-[0-9a-f-]{1,440}$/, open: "spooder://hi?code=" },
    // A scanned My Code: a 64-character key, then its other fields.
    add: { shape: /^key=[0-9a-f]{64}(&[a-z]{1,4}=[A-Za-z0-9%._~-]{0,1300}){0,4}$/, open: "spooder://add?" }
  };

  function show(id) {
    var element = document.getElementById(id);
    if (element) { element.hidden = false; }
    return element;
  }

  var kind = kinds[document.body.getAttribute("data-link")];
  var value = window.location.hash.slice(1);

  if (STORE) {
    var get = show("get");
    if (get) { get.href = STORE; }
  } else {
    show("soon");
  }

  if (!kind || !kind.shape.test(value)) {
    show("broken");
    return;
  }

  var open = show("open");
  if (open) { open.href = kind.open + value; }
  // What to do after getting the app only makes sense once it can be got.
  if (STORE) { show("steps"); }

  var copy = document.getElementById("copy");
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText(value).then(function () {
        copy.textContent = "Copied";
      });
    });
  }
})();
