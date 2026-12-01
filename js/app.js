document.addEventListener("DOMContentLoaded", () => {

    // Зареждане на галерия от JSON с AJAX
    const galleryGrid = document.getElementById("galleryGrid");
    if (galleryGrid) {
        fetch("data/gallery.json")
            .then(response => {
                if (!response.ok) throw new Error("Неуспешно зареждане на галерията");
                return response.json();
            })
            .then(images => {
                images.forEach(item => {
                    const img = document.createElement("img");
                    img.src = item.src;
                    img.alt = item.title;
                    img.title = item.title;
                    galleryGrid.appendChild(img);
                });
            })
            .catch(err => console.error("Грешка в галерията:", err));
    }

    // Зареждане ан коментари и добавяне с AJAX
    const commentsList = document.getElementById("commentsList");
    const commentForm = document.getElementById("commentForm");

    function renderComment(comment) {
        const box = document.createElement("div");
        box.className = "comment-item";
        box.innerHTML = `
            <div class="comment-header">
                <strong>${comment.author}</strong>
                <span>${comment.date}</span>
            </div>
            <p>${comment.text}</p>
        `;
        commentsList.prepend(box);
    }

    if (commentsList) {
        // Зареждаме базовите коментари от JSON файла
        fetch("data/comments.json")
            .then(response => {
                if (!response.ok) throw new Error("Неуспешно зареждане на коментарите");
                return response.json();
            })
            .then(data => {
                data.forEach(comment => renderComment(comment));

                // Зареждаме и добавените от потребителя (localStorage)
                const savedComments = JSON.parse(localStorage.getItem("userComments") || "[]");
                savedComments.forEach(comment => renderComment(comment));
            })
            .catch(err => console.error("Грешка в коментарите:", err));
    }

    if (commentForm) {
        commentForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Спира презареждането на страницата

            const author = document.getElementById("authorInput").value.trim();
            const text = document.getElementById("textInput").value.trim();
            const date = new Date().toISOString().split("T")[0];

            if (!author || !text) return;

            const newComment = { author, text, date };

            renderComment(newComment);

            // Запазваме го в браузъра, за да стои и след презареждане
            const savedComments = JSON.parse(localStorage.getItem("userComments") || "[]");
            savedComments.push(newComment);
            localStorage.setItem("userComments", JSON.stringify(savedComments));

            commentForm.reset();
        });
    }

    //Контактна форма без презареждане
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("contactName").value.trim();
            const status = document.getElementById("contactStatus");

            status.textContent = `Благодаря, ${name}! Съобщението Ви беше изпратено успешно.`;
            contactForm.reset();
        });
    }
});