/**
    This JavaScript file contains the credit data for the website.
    It defines the structure and content of the credits information.

    @author ZodiaKGalXy
    Since: 2026-12-22
*/

/*
 * This object holds the credits data, including categories and personnel.
 */
const { category, personnel, socialBtn, renderCredits } = window.Credits;

category.start("#34BEED", "Shop Developers");
personnel.add(
    "Ocarina",
    "is the creator of WiiMart! He began working on it after the unsuccess of Rii Shop. As the owner, he maintains the shop entirely.",
    "media/pfp-ocarina.png",
    "media/sound-zelda.mp3",
    socialBtn("https://github.com/Ocarinaoftime", "GitHub"),
    socialBtn("https://www.youtube.com/@Epicboss16", "YouTube"),
    socialBtn("extras/whatsapp.jpg", "WhatsApp")
);
category.end();

category.start("violet", "Contributors");
personnel.add(
    "Saulfabreg",
    "is one of the Virtual Console inject creators. They've made injects for Nintendo 64 and NES.",
    "media/pfp-saul.png",
    socialBtn("https://saulfabreg-wiivc.blogspot.com/", "Website"),
    socialBtn("https://x.com/saulfabregwiivc", "Twitter"),
    socialBtn("https://www.youtube.com/@saulfabregwiivc", "YouTube")
);
category.end();

// After everything is made, render the credits to the page
renderCredits();