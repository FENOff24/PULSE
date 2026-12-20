const temaDugmesi = document.querySelector("#tema");

if (localStorage.getItem("tema") === "karanlik") {
    document.body.classList.add("karanlik");
    if (temaDugmesi !== null) {
        temaDugmesi.textContent = "Aydınlık";
    }
}

if (temaDugmesi !== null) {
    temaDugmesi.addEventListener("click", function () {
        document.body.classList.toggle("karanlik");

        if (document.body.classList.contains("karanlik")) {
            temaDugmesi.textContent = "Aydınlık";
            localStorage.setItem("tema", "karanlik");
        } else {
            temaDugmesi.textContent = "Karanlık";
            localStorage.setItem("tema", "aydinlik");
        }
    });
}

function sarkilariGetir() {
    const kayitli = localStorage.getItem("sarkilar");
    if (kayitli !== null) {
        return JSON.parse(kayitli);
    }
    return [
        { ad: "Blinding Lights", sanatci: "The Weeknd", kategori: "Pop", puan: 5 },
        { ad: "After Dark", sanatci: "Mr.Kitty", kategori: "Elektronik", puan: 5 }
    ];
}

function sarkilariKaydet(liste) {
    localStorage.setItem("sarkilar", JSON.stringify(liste));
}

const sarkiFormu = document.querySelector("#sarkiFormu");

if (sarkiFormu !== null) {
    sarkiFormu.addEventListener("submit", function (event) {
        event.preventDefault();

        const ad = document.querySelector("#sarkiAdi").value.trim();
        const sanatci = document.querySelector("#sanatci").value.trim();
        const kategori = document.querySelector("#kategori").value;
        const puan = Number(document.querySelector("#puan").value);
        const mesaj = document.querySelector("#formMesaj");

        if (ad === "" || sanatci === "") {
            mesaj.textContent = "Lütfen Şarkı Adı ve Sanatçı alanlarını doldurun!";
            return;
        }

        const sarkilar = sarkilariGetir();
        sarkilar.push({ ad: ad, sanatci: sanatci, kategori: kategori, puan: puan });
        sarkilariKaydet(sarkilar);

        mesaj.textContent = '"' + ad + '" kaydedildi! Müzik Keşfet sayfasında görebilirsin.';
        sarkiFormu.reset();
    });
}

const sarkiListesi = document.querySelector("#sarkiListesi");

function tabloyuCiz() {
    if (sarkiListesi === null) {
        return;
    }

    const sarkilar = sarkilariGetir();
    sarkiListesi.innerHTML = "";

    if (sarkilar.length === 0) {
        sarkiListesi.innerHTML = '<tr><td colspan="5">Henüz kayıtlı şarkı yok. Şarkı Ekle sayfasından ekleyebilirsin.</td></tr>';
        return;
    }

    for (let i = 0; i < sarkilar.length; i++) {
        const sarki = sarkilar[i];
        const satir = document.createElement("tr");

        satir.innerHTML =
            "<td>" + sarki.ad + "</td>" +
            "<td>" + sarki.sanatci + "</td>" +
            "<td>" + sarki.kategori + "</td>" +
            "<td>" + sarki.puan + " / 5</td>" +
            "<td>" +
                '<button class="guncelle-btn">Puan Güncelle</button> ' +
                '<button class="sil-btn">Sil</button>' +
            "</td>";

        const guncelleBtn = satir.querySelector(".guncelle-btn");
        guncelleBtn.addEventListener("click", function () {
            const yeniPuan = prompt(sarki.ad + " için yeni puanı girin (1-5):", sarki.puan);
            if (yeniPuan !== null && yeniPuan.trim() !== "") {
                const sayiPuan = Number(yeniPuan);
                if (sayiPuan >= 1 && sayiPuan <= 5) {
                    sarkilar[i].puan = sayiPuan;
                    sarkilariKaydet(sarkilar);
                    tabloyuCiz();
                } else {
                    alert("Lütfen 1 ile 5 arasında geçerli bir puan girin.");
                }
            }
        });

        const silBtn = satir.querySelector(".sil-btn");
        silBtn.addEventListener("click", function () {
            sarkilar.splice(i, 1);
            sarkilariKaydet(sarkilar);
            tabloyuCiz();
        });

        sarkiListesi.appendChild(satir);
    }
}

tabloyuCiz();