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

// Shop Developers
category.start("#4fa7ff", "Shop Developers");

personnel.add(
    "Ocarina",
    "is the creator of WiiMart! He began working on it after the unsuccess of Rii Shop. As the owner, he maintains the shop entirely.",
    "media/profiles/pfp-ocarina.png",
    "media/sound-zelda.mp3",
    socialBtn("https://github.com/Ocarinaoftime", "GitHub"),
    socialBtn("https://www.youtube.com/@Epicboss16", "YouTube"),
    socialBtn("extras/whatsapp.jpg", "WhatsApp")
);
personnel.add(
    "Pinecone",
    "is a Discord administrator and server hoster for WiiMart.",
    "media/profiles/pfp-pine.png",
    socialBtn("https://github.com/Pinecone-22", "GitHub")
);

personnel.add(
    "Wabagg123",
    "is one of the developers for WiiMart that contributes to the WiiConnect24 and Wii SOAP part of the shop.",
    "media/profiles/pfp-wabagg.png",
    socialBtn("https://www.youtube.com/@wabagg123/", "YouTube")
);

category.end(); // end of Shop Developers

// Discord Staff (includes moderators and admins)
category.start("#ff4f4f", "Discord Staff");

personnel.add(
    "RM05",
    "is a Discord moderator and WiiMart translation contributor.",
    "media/profiles/pfp-rm05.png",
    socialBtn("https://www.youtube.com/@Mr_RM05", "YouTube")
);

personnel.add(
    "ThatOneYoshi",
    "is one of the Discord administrators, they have contributed with some Virtual Console injects.",
    "media/profiles/pfp-yoshi.png",
    "media/sound-yoshi.mp3",
    socialBtn("https://thatoneyoshi.org/", "Website"),
    socialBtn("https://github.com/ThatOneYoshi", "GitHub"),
    socialBtn("https://bsky.app/profile/thatoneyoshi.link", "Bluesky"),
    socialBtn("https://www.youtube.com/@thatoneyoshifan-balls", "YouTube")
);

personnel.add(
    "cosmobona56",
    "is one of the Discord administrators, and a music composer creating the \"WiiMart OST\" and various themes.",
    "media/profiles/pfp-cosmo.jpg",
    "media/sound-undertale-save.mp3",
    socialBtn("https://github.com/cosmobona56", "GitHub"),
    socialBtn("https://www.youtube.com/@cosmo.tv_de", "YouTube"),
    socialBtn("https://cosmobona56.de", "Website")
);

personnel.add(
    "A for Animation",
    "is one of the Discord moderators, they have contributed with some Virtual Console injects.",
    "media/profiles/pfp-afa.png",
    socialBtn("https://www.youtube.com/@AforAnimation888", "YouTube")
);

personnel.add(
    "YumeSoul",
    "is one of the Discord moderators, they have contributed with some Virtual Console injects.",
    "media/profiles/pfp-forgorarchive.png",
    socialBtn("https://www.youtube.com/channel/UCuga0ZNSKSSCxymuFyVLraw", "YouTube")
);

category.end(); // end of Discord Staff

// Contributors
category.start("#784fff", "Contributors");

personnel.add(
    "DefeatOf13",
    "created the mascot Miis for WiiMart and the upcoming DSiMart. He also made the WiiMart 3DS theme along with the Wii U forwarder.",
    "media/profiles/pfp-def.png",
    socialBtn("https://www.youtube.com/@defeatof13", "YouTube"),
    socialBtn("https://defitmods.xyz", "Website")
);

personnel.add(
    "Roulettz",
    "created the first 2006 banner WiiMart WAD.",
    "media/profiles/pfp-roulettz.jpg",
    "media/sound-shop-finish.wav"
);

personnel.add(
    "Nathan Boehm",
    "'s project, WiiShopChannel.net, often helped out WiiMart for reference purposes.",
    "media/profiles/pfp-comp.gif",
    "media/sound-points.mp3",
    socialBtn("https://nathanboehm.com", "Website"),
    socialBtn("https://www.youtube.com/@NathanBoehm", "YouTube")
);

personnel.add(
    "Saulfabreg",
    "is one of the Virtual Console inject creators. They've made injects for Nintendo 64 and NES.",
    "media/profiles/pfp-saul.png",
    "media/sound-vc.mp3",
    socialBtn("https://saulfabreg-wiivc.blogspot.com/", "Website"),
    socialBtn("https://x.com/saulfabregwiivc", "Twitter"),
    socialBtn("https://www.youtube.com/@saulfabregwiivc", "YouTube")
);

personnel.add(
    "Onion Mastori",
    "is one of the Virtual Console inject creators. They've made injects for SNES, Sega Geneis, and more.",
    "media/profiles/pfp-onion.png",
    socialBtn("https://www.youtube.com/@onionmastori", "YouTube"),
    socialBtn("https://www.youtube.com/@xboxnostalgic101", "YouTube")
);

personnel.add(
    "ZodiaKGalXy",
    "is one of the custom-title creators. He has injected Flash titles.",
    "media/profiles/pfp-zodiak.png",
    "media/sound-reachstars.mp3",
    socialBtn("https://www.youtube.com/@ZodiaKGalXy", "YouTube")
);

personnel.add(
    "Waluigi",
    "is one of the Virtual Console inject creators. They've made injects for SNES and Sega Geneis.",
    "media/profiles/pfp-waluigi.png"
);

category.end(); // end of Contributors

// WiiMart Beta Testers
category.start("#6d8e9e", "Beta Testers");
category.end(); // end of WiiMart Beta Testers

// After everything is made, render the credits to the page
renderCredits();