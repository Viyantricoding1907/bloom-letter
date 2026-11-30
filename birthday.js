
// MENGAMBIL ELEMEN HTML

const letterForm = document.getElementById("letterForm");
const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");

const letterArea = document.getElementById("letterArea");

const showReceiver = document.getElementById("showReceiver");
const showMessage = document.getElementById("showMessage");
const showSender = document.getElementById("showSender");

let letterSaved = false;


// MENYIMPAN SURAT

letterForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const sender = document.getElementById("sender").value.trim();
    const receiver = document.getElementById("receiver").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!sender || !receiver || !message) {
        alert("Silakan isi semua bagian surat!");
        return;
    }

    showSender.textContent = "With love, " + sender;
    showReceiver.textContent = "Dear " + receiver + ",";
    showMessage.textContent = message;

    letterSaved = true;

    alert("Surat berhasil disimpan! 💗 Sekarang tekan amplop pada buket bunga.");
});


// MEMBUKA SURAT

openLetter.addEventListener("click", function() {

    if (!letterSaved) {
        alert("Buat dan simpan suratmu terlebih dahulu ya! 💌");
        return;
    }

    letterArea.classList.add("show");

    letterArea.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// MENUTUP SURAT

closeLetter.addEventListener("click", function() {
    letterArea.classList.remove("show");
});


// MENGUBAH GAYA BUKET

const flowerStyle = document.getElementById("flowerStyle");
const bouquet = document.getElementById("bouquet");
const flowers = document.getElementById("flowers");

const flowerStyles = {
    romantic: ["🌷", "🌸", "🌹", "🌼", "🌷", "🌸", "🌹"],
    sunshine: ["🌻", "🌼", "🌻", "🌼", "🌻", "🌼", "🌻"],
    lavender: ["💜", "🪻", "🌸", "🪻", "💜", "🌸", "🪻"]
};

flowerStyle.addEventListener("change", function() {

    bouquet.classList.remove("sunshine", "lavender");

    if (this.value !== "romantic") {
        bouquet.classList.add(this.value);
    }

    const selectedFlowers = flowerStyles[this.value];
    const flowerElements = flowers.querySelectorAll(".flower");

    flowerElements.forEach(function(flower, index) {
        flower.textContent = selectedFlowers[index];
    });

});

// MENGIRIM BALASAN

sendReply.addEventListener("click", function() {

    const reply = replyMessage.value.trim();

    if (!reply) {
        alert("Tuliskan balasanmu terlebih dahulu! 💗");
        return;
    }

    replyResult.replaceChildren();

    const title = document.createElement("h3");
    title.textContent = "💌 Balasanmu";

    const content = document.createElement("p");
    content.textContent = reply;

    replyResult.append(title, content);

    replyMessage.value = "";

});


// MEMBUAT LINK BUKET

const shareBouquet = document.getElementById("shareBouquet");
const shareResult = document.getElementById("shareResult");

shareBouquet.addEventListener("click", function() {

    const sender = document.getElementById("sender").value.trim();
    const receiver = document.getElementById("receiver").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!sender || !receiver || !message) {
        alert("Isi surat terlebih dahulu sebelum membuat link!");
        return;
    }

    const bouquetData = {
        sender: sender,
        receiver: receiver,
        message: message
    };

    const encodedData = btoa(
        unescape(encodeURIComponent(JSON.stringify(bouquetData)))
    );

    const link = window.location.origin +
        window.location.pathname +
        "?gift=" + encodedData;

    shareResult.textContent = "Link buket berhasil dibuat!";

    const linkElement = document.createElement("a");
    linkElement.href = link;
    linkElement.textContent = "Buka Buket Ulang Tahun 💐";
    linkElement.style.display = "block";
    linkElement.style.marginTop = "10px";

    shareResult.appendChild(linkElement);

    const copyButton = document.createElement("button");
    copyButton.textContent = "Salin Link 💗";
    copyButton.className = "reply-button";

    copyButton.onclick = async function() {
        try {
            await navigator.clipboard.writeText(link);
            alert("Link berhasil disalin!");
        } catch (error) {
            alert("Tidak bisa menyalin link. Silakan salin tautan secara manual.");
        }
    };

    shareResult.appendChild(copyButton);

});


// ANIMASI KELopak BUNGA

function createPetal() {
    const petal = document.createElement("div");

    petal.className = "petal";
    petal.textContent = ["🌸", "🌷", "💗", "🌺"][
        Math.floor(Math.random() * 4)
    ];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (15 + Math.random() * 15) + "px";
    petal.style.animationDuration = (4 + Math.random() * 4) + "s";

    document.body.appendChild(petal);

    setTimeout(function() {
        petal.remove();
    }, 8500);
}

setInterval(createPetal, 1000);
