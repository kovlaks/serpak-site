export function adminForm(nonce: string) {
  return String.raw`<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>Generator skrótu PIN | Strefa najmu</title>
  <style nonce="${nonce}">
    * { box-sizing: border-box }
    body { margin: 0; background: #f6f2eb; color: #193840; font: 1rem/1.5 system-ui, sans-serif }
    main { max-width: 31rem; margin: clamp(1rem, 6vh, 4rem) auto; padding: 0 1rem }
    article { padding: clamp(1rem, 5vw, 2rem); background: #fffdfa; border: 1px solid #ded9cf; border-radius: 1rem }
    small { font-weight: 700; letter-spacing: .12em; color: #526669 }
    h1 { margin: .25rem 0 1.4rem; font: 500 clamp(1.6rem, 6vw, 2rem)/1.2 Georgia, serif }
    fieldset { border: 0; margin: 0; padding: 0; min-width: 0 }
    label { display: block; font-size: .9rem; font-weight: 600; margin-bottom: 1rem }
    input, button { width: 100%; padding: .8rem; border-radius: .5rem; font: 1rem system-ui, sans-serif }
    input { margin-top: .3rem; background: white; border: 1px solid #aeb9b9; color: inherit }
    button { border: 0; background: #234a56; color: white; font-weight: 600; cursor: pointer }
    button:disabled { opacity: .6; cursor: wait }
    :focus-visible { outline: 3px solid #966330; outline-offset: 3px }
    code { display: block; padding: .8rem; margin: .6rem 0; background: #f6f2eb; overflow-wrap: anywhere; user-select: all }
    p { margin: 1rem 0 0; font-size: .95rem }
    p:empty { display: none }
  </style>
</head>
<body>
  <main>
    <article>
      <small>STREFA NAJMU</small>
      <h1>Generator skrótu PIN</h1>
      <noscript>Włącz JavaScript, aby użyć generatora.</noscript>
      <form method="post" autocomplete="off">
        <fieldset disabled>
          <label>Numer oferty
            <input id="propertyId" required pattern="[0-9]{2}[A-Z]-[0-9]{4}" maxlength="8"
              placeholder="np. 99Z-0000" autocapitalize="characters" spellcheck="false">
          </label>
          <label>Identyfikator najmu
            <input id="tenancyId" required pattern="[A-Za-z0-9][A-Za-z0-9_\-]{0,63}" maxlength="64"
              autocapitalize="off" spellcheck="false">
          </label>
          <label>PIN najemcy
            <input id="pin" type="password" required inputmode="numeric" pattern="[0-9]{6}"
              maxlength="6" placeholder="6 cyfr" autocomplete="off">
          </label>
          <label>Klucz administratora
            <input id="adminKey" type="password" required pattern="[a-fA-F0-9]{64}"
              maxlength="64" autocomplete="off" title="64 znaki szesnastkowe">
          </label>
          <button type="submit">Wygeneruj skrót PIN</button>
        </fieldset>
      </form>
      <div id="result" hidden>
        <p>Wklej skrót do kolumny <strong>tenantPinHash</strong> w arkuszu Tenancies.</p>
        <code></code>
        <button type="button" id="copy">Kopiuj skrót</button>
      </div>
      <p role="status"></p>
    </article>
  </main>
  <script nonce="${nonce}">
    const form = document.querySelector("form");
    const fields = form.elements;
    const fieldset = document.querySelector("fieldset");
    const status = document.querySelector("[role=status]");
    const result = document.getElementById("result");
    const hash = document.querySelector("code");

    function clearResult() {
      status.textContent = hash.textContent = "";
      result.hidden = true;
    }

    window.addEventListener("pagehide", () => { form.reset(); clearResult(); });
    form.addEventListener("input", clearResult);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      clearResult();
      const body = JSON.stringify({
        propertyId: fields.propertyId.value, tenancyId: fields.tenancyId.value,
        pin: fields.pin.value, adminKey: fields.adminKey.value,
      });
      fields.pin.value = fields.adminKey.value = "";
      fieldset.disabled = true;
      status.textContent = "Generowanie…";
      try {
        const response = await fetch(location.pathname, {
          method: "POST", headers: { "Content-Type": "application/json" }, body,
          mode: "same-origin", credentials: "omit", redirect: "error", cache: "no-store",
        });
        if (response.status === 429) status.textContent = "Zbyt wiele prób. Spróbuj ponownie za 15 minut.";
        else if (response.status === 403) status.textContent = "Odmowa dostępu. Sprawdź klucz administratora.";
        else if (response.status === 400) status.textContent = "Sprawdź dane najmu i wybierz inny PIN.";
        else {
          const value = await response.text();
          if (!response.ok || !/^[a-f0-9]{64}$/.test(value)) throw new Error();
          hash.textContent = value;
          result.hidden = false;
          status.textContent = "Skrót jest gotowy do skopiowania.";
        }
      } catch {
        status.textContent = "Generator jest niedostępny. Spróbuj ponownie później.";
      } finally {
        fieldset.disabled = false;
      }
    });
    document.getElementById("copy").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(hash.textContent);
        status.textContent = "Skopiowano skrót.";
      } catch {
        status.textContent = "Zaznacz i skopiuj skrót ręcznie.";
      }
    });
    fieldset.disabled = false;
  </script>
</body>
</html>`;
}
