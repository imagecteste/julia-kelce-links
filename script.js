const redirectLinks = {
  deviantart: "https://www.deviantart.com/giantesstime",
  instagram: "https://www.instagram.com/giantesstime/",
  moreOfMe: "https://www.deviantart.com/giantesstime/tier/Julia-Kelce-Only-Fans-1353321851",
  patreon: "https://www.patreon.com/c/GiantessTime",
  tiktok: "https://www.tiktok.com/@julia.kelce",
  twitter: "https://x.com/giantesstime"
};

const openRedirectLink = (linkKey) => {
  const redirectUrl = redirectLinks[linkKey];

  if (!redirectUrl) {
    return;
  }

  window.open(redirectUrl, "_blank", "noopener,noreferrer");
};

document.querySelectorAll("[data-link]").forEach((redirectButton) => {
  redirectButton.addEventListener("click", () => {
    openRedirectLink(redirectButton.dataset.link);
  });
});
