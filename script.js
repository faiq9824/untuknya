const music = document.getElementById("music");

function ketik(elemen, teks, kecepatan, callback) {
    elemen.innerHTML = "";
    
    // Buat elemen span untuk menampung teks yang sedang diketik + kursor
    const spanTeks = document.createElement("span");
    spanTeks.classList.add("typing-active");
    elemen.appendChild(spanTeks);

    let i = 0;
    let interval = setInterval(() => {
        // Masukkan huruf demi huruf ke dalam span
        spanTeks.textContent += teks.charAt(i);
        i++;

        if (i >= teks.length) {
            clearInterval(interval);
            // Setelah selesai mengetik paragraf ini, hapus kursornya
            spanTeks.classList.remove("typing-active");
            
            if (callback) callback();
        }
    }, kecepatan);
}


function openLetter() {

    music.play().catch(() => {});

    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("letterPage").classList.remove("hidden");

    // pastikan overlay masih tersembunyi
    const overlay = document.getElementById("endingOverlay");
    overlay.classList.remove("show");

    const paragraf = document.querySelectorAll("#surat p");

    paragraf.forEach(p => {
        p.innerHTML = "";
        p.classList.remove("typing-active");
    });

    document.getElementById("letterPage").scrollIntoView({
        behavior: "smooth"
    });

    setTimeout(() => {

        let totalDelay = 0;

        const autoScroll = setInterval(() => {

            const target = document.body.scrollHeight;
            const current = window.scrollY;

            const speed = Math.min(4, (target - current) / 200);

            window.scrollBy(0, speed);

        }, 16);

        paragraf.forEach((p) => {

            const teks = p.dataset.text;

            setTimeout(() => {

                p.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                ketik(p, teks, 85);

            }, totalDelay);

            totalDelay += (teks.length * 85) + 1800;

        });

        setTimeout(() => {

            clearInterval(autoScroll);

            // jeda setelah surat selesai
            setTimeout(() => {

                // fade out musik
                let volume = music.volume;

                const fade = setInterval(() => {

                    volume -= 0.05;

                    if (volume <= 0) {

                        music.pause();
                        music.volume = 1;
                        clearInterval(fade);

                    } else {

                        music.volume = volume;

                    }

                }, 150);

                // shooting star terakhir
                const lastStar = document.createElement("div");
                lastStar.className = "shooting-star";
                lastStar.style.top = "18%";
                lastStar.style.left = "-10%";

                document.body.appendChild(lastStar);

                setTimeout(() => {
                    lastStar.remove();
                }, 4000);

                // tampilkan ending setelah sedikit jeda
                setTimeout(()=>{

    overlay.classList.remove("hidden");
    overlay.classList.add("show");

},800);
            }, 500);

        }, totalDelay + 2000);

    }, 1000);
}
const stars = document.querySelector(".stars");

for(let i=0;i<100;i++){

    const star=document.createElement("span");

    star.className="star";

    const size=Math.random()*2+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.animationDuration=(2+Math.random()*4)+"s";

    star.style.animationDelay=(-Math.random()*6)+"s";

    star.style.opacity=Math.random();

    stars.appendChild(star);

}
