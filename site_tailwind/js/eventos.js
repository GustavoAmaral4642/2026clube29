
document.addEventListener("DOMContentLoaded", function () {

    // FILTROS DOS EVENTOS

    const filterButtons = document.querySelectorAll("[data-filter]");
    const eventGrid = document.querySelector("#proximos-eventos .grid");

    // EVENTOS SALVOS NO NAVEGADOR

    let savedEvents = JSON.parse(
        localStorage.getItem("clube29_eventos")
    ) || [];

    const activeClasses = [
        "bg-blue-900",
        "text-white",
        "border-blue-900"
    ];

    const inactiveClasses = [
        "bg-white",
        "text-blue-950",
        "border-blue-200",
        "hover:bg-blue-50"
    ];

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            eventGrid.querySelectorAll("[data-category]").forEach(function (card) {

                const cardCategory = card.dataset.category;

                if (selectedCategory === "all" ||
                    selectedCategory === cardCategory) {

                    card.hidden = false;

                } else {

                    card.hidden = true;

                }

            });

            filterButtons.forEach(function (filterButton) {

                const isActive = filterButton === button;

                filterButton.setAttribute(
                    "aria-pressed",
                    isActive ? "true" : "false"
                );

                if (isActive) {

                    filterButton.classList.remove(...inactiveClasses);
                    filterButton.classList.add(...activeClasses);

                } else {

                    filterButton.classList.remove(...activeClasses);
                    filterButton.classList.add(...inactiveClasses);

                }

            });

        });

    });


    // FORMULARIO DE ADICIONAR EVENTOS

    const openEventForm = document.querySelector("#open-event-form");
    const closeEventForm = document.querySelector("#close-event-form");
    const eventFormContainer = document.querySelector("#event-form-container");

    // Abre o formulario
    openEventForm.addEventListener("click", function () {

        eventFormContainer.classList.remove("hidden");
        eventFormContainer.classList.add("flex");

    });

    // Fecha o formulario
    closeEventForm.addEventListener("click", function () {

        eventFormContainer.classList.add("hidden");
        eventFormContainer.classList.remove("flex");

    });


    // CRIAR CARD DE UM NOVO EVENTO

    function createEventCard(eventData) {

        const card = document.createElement("article");

        card.dataset.category = eventData.category;

        card.className = "overflow-hidden rounded-xl border-b-4 border-red-500 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl";

        // Imagem do evento
        const image = document.createElement("img");

        image.src = "../img/bg-eventos.jpg";
        image.alt = "Imagem do evento";
        image.className = "h-48 w-full object-cover sm:h-52";
        image.loading = "lazy";

        // Conteudo do card
        const content = document.createElement("div");

        content.className = "p-4 sm:p-5";

        // Nome
        const title = document.createElement("h3");

        title.className = "text-xl font-bold text-blue-950";
        title.textContent = eventData.title;

        // Data e horario
        const date = document.createElement("p");

        date.className = "mt-3 text-sm text-slate-600";

        const dateParts = eventData.date.split("-");

        date.textContent = "◷ " + dateParts[2] + "/" +
            dateParts[1] + "/" + dateParts[0] +
            " às " + eventData.time;

        // Local
        const location = document.createElement("p");

        location.className = "mt-2 text-sm text-slate-600";
        location.textContent = "⌖ " + eventData.location;

        // Descricao
        const description = document.createElement("p");

        description.className = "mt-3 text-sm text-slate-600";
        description.textContent = eventData.description;

        // Link de informacoes
        const link = document.createElement("a");

        link.href = "../contato.html";
        link.className = "mt-5 inline-block font-semibold text-blue-800 transition hover:text-red-600";
        link.textContent = "Mais informações →";

        // Monta o card
        content.appendChild(title);
        content.appendChild(date);
        content.appendChild(location);

        if (eventData.description) {
            content.appendChild(description);
        }

        content.appendChild(link);

        card.appendChild(image);
        card.appendChild(content);

        return card;

    }


    // CARREGAR EVENTOS SALVOS

    savedEvents.forEach(function (eventData) {

        const card = createEventCard(eventData);

        eventGrid.appendChild(card);

    });


    // SALVAR NOVO EVENTO

    const eventForm = document.querySelector("#event-form");

    eventForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Pega as informacoes preenchidas
        const eventData = {

            title: document.querySelector("#event-title").value,
            category: document.querySelector("#event-category").value,
            date: document.querySelector("#event-date").value,
            time: document.querySelector("#event-time").value,
            location: document.querySelector("#event-location").value,
            description: document.querySelector("#event-description").value

        };

        // Cria o novo card
        const newCard = createEventCard(eventData);

        eventGrid.appendChild(newCard);

        // Salva o evento no navegador
        savedEvents.push(eventData);

        localStorage.setItem(
            "clube29_eventos",
            JSON.stringify(savedEvents)
        );

        // Limpa o formulario
        eventForm.reset();

        // Volta para o filtro Todos
        filterButtons[0].click();

        // Fecha o formulario
        eventFormContainer.classList.add("hidden");
        eventFormContainer.classList.remove("flex");

    });


    // ANIMACAO DE ENTRADA DO CLUBE 29

    const animeElements = document.querySelectorAll("[data-anime]");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    animeElements.forEach(function (element) {

        if (reduceMotion) {
            element.classList.add("anime");
            return;
        }

        const delay = Number(element.getAttribute("data-anime"));

        if (!isNaN(delay)) {

            setTimeout(function () {
                element.classList.add("anime");
            }, delay);

        }

    });

});
