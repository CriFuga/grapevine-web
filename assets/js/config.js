/*
 * Grapevine site: the one place for the download and beta links.
 *
 * Every button or link with a data-link="<key>" attribute reads its URL from here
 * (site.js applies them on every page). While a value is an empty string the
 * button stays disabled and shows its "in arrivo" text; once a URL is filled in,
 * the button becomes a real link and shows its data-ready text instead.
 *
 * Without JavaScript the buttons simply stay in their "in arrivo" state.
 */
window.GRAPEVINE_CONFIG = {
  /* Google Play package name of the Android app. */
  playPackage: "com.fugush.grapevine",

  links: {
    /* Step 1 of the closed test: the open Google Group testers join first,
       e.g. "https://groups.google.com/g/<group-name>". */
    betaGroup: "https://groups.google.com/g/grapevine-app-beta",

    /* Step 2: the Play Console opt-in page of the closed test,
       usually "https://play.google.com/apps/testing/com.fugush.grapevine". */
    betaOptIn: "https://play.google.com/apps/testing/com.fugush.grapevine",

    /* The store listing, once testers can install (or once the app is public):
       "https://play.google.com/store/apps/details?id=com.fugush.grapevine". */
    playStore: "https://play.google.com/store/apps/details?id=com.fugush.grapevine"
  },

  /* Contact address for feedback and privacy requests. */
  contactEmail: "zerograpevine@gmail.com"
};
