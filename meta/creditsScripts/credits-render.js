/**
    This JavaScript file contains the credit rendering process 
    to be used for credits-data.js. It dynamically generates credit
    categories and personnel based on the data provided in credits-data.js.
    
    @author ZodiaKGalXy
    Since: 2026-12-22
*/
(() => {
    // Initialize categories array and currentCategory variable
    const categories = [];
    let currentCategory = null;

    // Define icons of social platforms
    const icons = {
        GitHub: "meta/ico-git.png",
        YouTube: "meta/ico-yt.png",
        WhatsApp: "meta/ico-whatsapp.png",
        Website: "meta/ico-web.png",
        Bluesky: "meta/ico-bsky.png",
        Twitter: "meta/ico-twt.png",
        Discord: "meta/ico-discord.png",
        Twitch: "meta/ico-twitch.png",
        GBATemp: "meta/ico-gbatemp.png",
    };

    /**
     * This function creates a social button object which
     * contains the URL, platform name, and an icon corresponding to the platform.
     * 
     * @param {string} url The URL of the social media profile.
     * @param {string} platform The name of the social media platform.
     * @returns {Object} The social button object.
     */
    function socialBtn(url, platform) {
        const icon = icons[platform];

        // If the platform is not recognized, throw an error
        if (!icon) {
            throw new Error(`Unknown social platform: ${platform}`);
        }

        return { url, platform, icon };
    }

    /*
        This constant holds the category object which is used to manage credit categories.
    */
    const category = {
        /**
         * This method starts a new credit category with the specified color and title.
         * 
         * @param {string} color A color code for the category's border and heading.
         * @param {string} title The title of the credit category.
         */
        start(color, title) {
            /* 
                If there's already a current category, throw an error.
                Prevents starting a new category without ending the previous one.
            */
            if (currentCategory) {
                throw new Error("End the current category before starting another.");
            }

            currentCategory = { color, title, people: [] };
        },


        /**
         * This method ends the current credit category 
         * and adds it to the categories array.
         */
        end() {
            /*
                If there's no current category, throw an error.
                Prevents ending a category that hasn't been started.
            */
            if (!currentCategory) {
                throw new Error("Cannot end a category that has not been started.");
            }

            categories.push(currentCategory);
            currentCategory = null;
        }
    };

    // This constant holds the personnel object which is used to manage who is credited.
    const personnel = {
        /**
         * This method adds a new personnel entry to the current credit category.
         * 
         * @param {string} name The name of the personnel.
         * @param {string} description The description of the personnel.
         * @param {string} image The URL of the personnel's image.
         * @param {string|null} audioOrFirstLink The URL of the personnel's audio or the first link.
         * @param {...string} moreLinks Additional links for the personnel.
         */
        add(name, description, image, audioOrFirstLink = null, ...moreLinks) {
            /*
                If there's no current category, throw an error.
                Prevents adding personnel without a category.
            */
            if (!currentCategory) {
                throw new Error("Start a category before adding personnel.");
            }

            let audio = null;
            let links = moreLinks;

            // Determine if the fourth argument is an audio URL or a link
            if (typeof audioOrFirstLink === "string") {
                audio = audioOrFirstLink;
            } else if (audioOrFirstLink) {
                links = [audioOrFirstLink, ...moreLinks];
            }

            currentCategory.people.push({
                name,
                description,
                image,
                audio,
                links
            });
        }
    };

    /**
     * This function renders a personnel entry as a figure element 
     * with an image, caption, and optional links.
     * 
     * @param {Object} person The personnel object containing name, description, image, audio, and links.
     * @returns {HTMLElement} The rendered figure element for the personnel.
     */
    function renderPerson(person) {
        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.loading = "lazy";
        image.src = person.image;
        image.alt = person.name;
        image.className = "pfp";

        const caption = document.createElement("figcaption");
        const name = document.createElement("b");

        // If the person has an audio file, create an interactive name element
        if (person.audio) {
            const italicName = document.createElement("i");
            italicName.textContent = person.name;
            name.append(italicName);

            image.style.cursor = "help";
            image.tabIndex = 0;
            image.setAttribute("role", "button");
            image.setAttribute("aria-label", `Play sound for ${person.name}`);

            const playSound = () => {
                const playback = new Audio(person.audio);
                playback.play().catch(error => {
                    console.error(`Could not play audio for ${person.name}:`, error);
                });
            };

            image.addEventListener("click", playSound);
            image.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    playSound();
                }
            });
        } else {
            // Otherwise, just display the name normally
            name.textContent = person.name;
        }

        caption.append(name, document.createTextNode(` ${person.description}`));

        // If the person has links, create buttons for each link
        if (person.links.length > 0) {
            caption.append(document.createElement("br"));
            caption.append(document.createElement("br"));

            person.links.forEach(linkData => {
                const link = document.createElement("a");
                link.href = linkData.url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.className = "credit-button";
                link.setAttribute("aria-label", `${person.name} on ${linkData.platform}`);

                const icon = document.createElement("img");
                icon.loading = "lazy";
                icon.src = linkData.icon;
                icon.className = "ico";
                icon.alt = "";

                link.append(icon);
                caption.append(link);
            });
        }

        figure.append(image, caption);
        return figure;
    }

    /**
     * This function renders the credits by creating category boxes and personnel entries.
     */
    function renderCredits() {
        if (currentCategory) {
            throw new Error("End the current category before rendering credits.");
        }

        const container = document.getElementById("credit-categories");

        // If the container element is not found, throw an error
        if (!container) {
            throw new Error('Missing element with id="credit-categories".');
        }

        categories.forEach(item => {
            const box = document.createElement("div");
            box.className = "box";
            box.style.borderColor = item.color;

            const heading = document.createElement("h2");
            heading.textContent = item.title;
            heading.style.color = item.color;
            heading.style.textShadow = `0 2px 4px ${item.color}`;
            box.append(heading, document.createElement("hr"));

            item.people.forEach((person, index) => {
                box.append(renderPerson(person));

                if (index < item.people.length - 1) {
                    box.append(document.createElement("hr"));
                }
            });

            container.append(box);
        });
    }

    window.Credits = {
        category,
        personnel,
        socialBtn,
        renderCredits
    };
})();