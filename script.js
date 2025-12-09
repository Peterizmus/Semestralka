// GLOBÁLNA FUNKCIA NA STIAHNUTIE SÚBORU
function stiahniSubor(dataObjekt) {
  const jsonString = JSON.stringify(dataObjekt, null, 2);
  const blob = new Blob([jsonString], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const datum = new Date().toISOString().slice(0, 10);

  const a = document.createElement("a");
  a.href = url;
  a.download = `ziadost_klienta_${datum}.json`;

  a.click();
  URL.revokeObjectURL(url);
}

// GLOBÁLNA FUNKCIA PRE VYHĽADÁVANIE A PRESMEROVANIE
function spustitVyhladavanie(event) {
  if (event.key === "Enter") {
    const query = event.target.value.toLowerCase().trim();
    let targetPage = "";

    // Logika vyhľadávania na základe kľúčových slov
    if (
      query.includes("sluzby") ||
      query.includes("servis") ||
      query.includes("design")
    ) {
      targetPage = "sluzby.html";
    } else if (
      query.includes("produkty") ||
      query.includes("tovar") ||
      query.includes("material")
    ) {
      targetPage = "produkty.html";
    } else if (query.includes("okna") || query.includes("window")) {
      targetPage = "produkty.html#okna";
    } else if (query.includes("dvere") || query.includes("door")) {
      targetPage = "produkty.html#dvere";
    } else if (
      query.includes("terasove") ||
      query.includes("terasa") ||
      query.includes("patio") ||
      query.includes("veranda") ||
      query.includes("posuvne systemy") ||
      query.includes("terasove systemy")
    ) {
      targetPage = "produkty.html#posuvne-systemy";
    } else if (
      query.includes("kontakt") ||
      query.includes("adresa") ||
      query.includes("mapa") ||
      query.includes("telefon") ||
      query.includes("e-mail")
    ) {
      targetPage = "kontakt.html";
    } else if (
      query.includes("o nas") ||
      query.includes("kvalita") ||
      query.includes("historia") ||
      query.includes("team") ||
      query.includes("tím")
    ) {
      targetPage = "onas.html";
    } else if (query.includes("domov") || query === "home") {
      targetPage = "index.html";
    }

    // Ak sa našla zhoda, presmerovať
    if (targetPage) {
      window.location.href = targetPage;
    } else {
      // Ak sa nenašla zhoda
      alert(
        'Nenašiel sa žiadny výsledok pre "' +
          query +
          '". Skúste "sluzby" alebo "produkty".'
      );
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  // 1. MANIPULÁCIA S MOBILNÝM MENU
  const hamburger = document.querySelector(".hamburger");
  const navigacia = document.querySelector(".navigacia");
  if (hamburger && navigacia) {
    // 1.1. Funkcia na prepínanie mobilného menu a symbolu (☰ <-> ✕)
    hamburger.addEventListener("click", function () {
      navigacia.classList.toggle("active"); // Kľúčová trieda, ktorá menu zobrazí
      if (navigacia.classList.contains("active")) {
        hamburger.innerHTML = "✕";
      } else {
        hamburger.innerHTML = "☰";
      }
    });

    // 1.2. ZATVORENIE MENU PO KLIKNUTÍ NA AKÝKOĽVEK ODKAZ
    document.querySelectorAll(".navigacia a").forEach((link) => {
      link.addEventListener("click", function () {
        if (navigacia.classList.contains("active")) {
          navigacia.classList.remove("active");
          hamburger.innerHTML = "☰";
        }
      });
    });
  }

  // 2. PRIPOJENIE VYHĽADÁVANIA NA INPUTY
  const inputDesktop = document.getElementById("vyhladavaciInputDesktop");
  const inputMobil = document.getElementById("vyhladavaciInputMobil");

  if (inputDesktop) {
    inputDesktop.addEventListener("keydown", spustitVyhladavanie);
  }
  if (inputMobil) {
    inputMobil.addEventListener("keydown", spustitVyhladavanie);
  }

  // 3. MANIPULÁCIA S HLAVNÝM KONTAKTNÝM FORMULÁROM
  const kontaktFormular = document.getElementById("kontakt-formular");
  const spatnaVazbaContainer = document.getElementById(
    "spatna-vazba-container"
  );
  if (kontaktFormular && spatnaVazbaContainer) {
    kontaktFormular.addEventListener("submit", (e) => {
      e.preventDefault();
      // ZBER DÁT Z FORMULÁRA
      let dataKlienta = {
        meno: document.getElementById("meno").value.trim(),
        priezvisko: document.getElementById("priezvisko").value.trim(),
        titul: document.getElementById("titul").value.trim(),
        email: document.getElementById("email").value.trim(),
        telefon: document.getElementById("telefon").value.trim(),
        sprava: document.getElementById("sprava").value.trim(),
      };

      spatnaVazbaContainer.innerHTML = "";
      let chyby = [];

      // OVERENIE DÁT
      if (dataKlienta.meno.length < 2)
        chyby.push("Meno musí obsahovať aspoň 2 znaky.");
      if (dataKlienta.priezvisko.length < 2)
        chyby.push("Priezvisko musí obsahovať aspoň 2 znaky.");
      if (!dataKlienta.email.includes("@") || !dataKlienta.email.includes("."))
        chyby.push("Prosím, zadajte platnú e-mailovú adresu.");
      if (dataKlienta.sprava.length === 0)
        chyby.push("Prosím, uveďte detaily projektu.");

      // VÝSLEDOK MANIPULÁCIE
      if (chyby.length > 0) {
        const chybovyZoznam = document.createElement("ul");
        chybovyZoznam.classList.add("chybove-hlaska");
        chyby.forEach((chyba) => {
          const listItem = document.createElement("li");
          listItem.textContent = chyba;
          chybovyZoznam.appendChild(listItem);
        });
        spatnaVazbaContainer.appendChild(chybovyZoznam);
      } else {
        spatnaVazbaContainer.innerHTML = `
                    <p class="uspesne-hlaska">✅ Požiadavka bola odoslaná.</p>
                    <button id="stiahnut-data-tlacidlo" class="tlacidlo tlacidlo-sekundarne okraj-hore-2">
                        Stiahnuť kópiu mojich dát (.json)
                    </button>
                `;

        // PRIDANIE POSLUCHÁČA NA TLAČIDLO STIAHNUTIA
        document
          .getElementById("stiahnut-data-tlacidlo")
          .addEventListener("click", () => {
            stiahniSubor(dataKlienta);
            spatnaVazbaContainer.innerHTML = "";
          });

        kontaktFormular.reset();
      }
    });
  }

  // 4. MANIPULÁCIA S FORMULÁROM PRE JEDNODUCHÚ OTÁZKU
  const otazkaFormular = document.getElementById("otazka-formular");
  const otazkaSpatnaVazba = document.getElementById("otazka-spatna-vazba");

  if (otazkaFormular && otazkaSpatnaVazba) {
    otazkaFormular.addEventListener("submit", (e) => {
      e.preventDefault();

      const meno = document.getElementById("otazka-meno").value.trim();
      const email = document.getElementById("otazka-email").value.trim();
      const sprava = document.getElementById("otazka-sprava").value.trim();

      otazkaSpatnaVazba.innerHTML = "";

      if (meno.length < 2 || !email.includes("@") || sprava.length < 10) {
        otazkaSpatnaVazba.innerHTML = `
                    <p class="chybove-hlaska" style="color: red; font-weight: bold; margin-top: 10px;">
                        ❌ Chyba: Vyplňte všetky polia správne (Meno > 2, E-mail s @, Otázka > 10 znakov).
                    </p>`;
        return;
      }

      otazkaSpatnaVazba.innerHTML = `
                <p class="uspesne-hlaska" style="color: green; font-weight: bold; margin-top: 10px;">
                    ✅ Ďakujeme, Vaša otázka bola úspešne zaslaná. Budeme Vás kontaktovať.
                </p>
            `;

      otazkaFormular.reset();
    });
  }

  // 5. MANIPULÁCIA S FAQ/AKORDEÓNOM
  document.querySelectorAll(".faq-otazka").forEach((otazka) => {
    otazka.addEventListener("click", function () {
      const faqItem = this.closest(".faq-item");
      const odpoved = faqItem.querySelector(".faq-odpoved");

      faqItem.classList.toggle("active");
      if (faqItem.classList.contains("active")) {
        odpoved.style.maxHeight = odpoved.scrollHeight + "px";
      } else {
        odpoved.style.maxHeight = null;
      }
    });
  });
  // 6. SCROLL TO TOP FUNKCIONALITA
  const scrollToTopBtn = document.getElementById("scrollToTopBtn");

  if (scrollToTopBtn) {
    // Zobrazí tlačidlo, keď používateľ odscrolluje 300px od vrchu
    window.onscroll = function () {
      if (
        document.body.scrollTop > 300 ||
        document.documentElement.scrollTop > 300
      ) {
        scrollToTopBtn.classList.add("zobrazit");
      } else {
        scrollToTopBtn.classList.remove("zobrazit");
      }
    };

    // Scrollovacia funkcia po kliknutí
    scrollToTopBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
});
