/* Contact form — enquiry interest preselection.
 *
 * Used only by /contact/. The /agentic-advertising/ page links to
 * /contact/?interest=agentic-advertising#contact-form. This script turns that
 * one flag into a selection in the existing "What do you need help with?"
 * dropdown, and does nothing else.
 *
 * Security contract:
 *   - ONE allowed token. Anything other than the exact string
 *     "agentic-advertising" is ignored, including case variants.
 *   - The query value is never written into the page. It is only ever
 *     compared. The option text comes from the option already in the DOM, so
 *     there is no path from the URL to rendered markup — no innerHTML, no
 *     insertAdjacentHTML, no new option is created.
 *   - No personal details are read from or placed in the URL.
 *   - The form is never submitted programmatically.
 *   - With JavaScript disabled the option is still present in the select and
 *     can be chosen by hand, so the enquiry path never depends on this file.
 *
 * The form's endpoint, field names, honeypot, required flags, consent
 * checkbox and thank-you redirect are untouched.
 */
(function () {
  "use strict";

  // The only query value this script recognises, and the exact option label it
  // maps to. Both are fixed here; neither comes from the URL.
  var ALLOWED = "agentic-advertising";
  var OPTION_LABEL = "Agentic advertising interest";

  function run() {
    var field = document.getElementById("f-need");
    if (!field || field.tagName !== "SELECT") return;

    var requested;
    try {
      requested = new URLSearchParams(window.location.search).get("interest");
    } catch (e) {
      return; // no URLSearchParams, or a malformed query — leave the form alone
    }
    if (requested !== ALLOWED) return;

    // Match an option that already exists. If the label is ever renamed and
    // this constant is not updated, nothing happens — the form simply opens
    // with its normal placeholder, which is the safe outcome.
    var options = field.options;
    for (var i = 0; i < options.length; i++) {
      if (options[i].text === OPTION_LABEL) {
        field.selectedIndex = i;
        // Let any listener on the field (validation styling, for example)
        // react as though a person had chosen it.
        field.dispatchEvent(new Event("change", { bubbles: true }));
        return;
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
