// The portfolio inquiry address used on both pages.
const contactEmail = "boakyedigitalmarketer@gmail.com";

document.querySelector("[data-contact]").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = form.querySelector(".form-status");

  if (!contactEmail) {
    status.textContent = "This template’s contact email is still a placeholder.";
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent("Portfolio inquiry");
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\r\nEmail: ${data.get("email")}\r\n\r\n${data.get("message")}`
  );

  status.textContent = "Opening a draft in your email app.";
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});

function openLinkedCase() {
  if (!/^#case-\d+$/.test(window.location.hash)) return;

  const card = document.getElementById(window.location.hash.slice(1));
  const details = card?.querySelector("details");
  if (details) details.open = true;
}

openLinkedCase();
window.addEventListener("hashchange", openLinkedCase);

const adGallery = document.getElementById("ad-examples");
const videoDialog = adGallery?.querySelector(".video-dialog");

if (videoDialog?.showModal) {
  const player = videoDialog.querySelector(".video-player");
  const heading = videoDialog.querySelector("#video-title");
  const sourceLink = videoDialog.querySelector(".video-source");

  adGallery.addEventListener("click", (event) => {
    const link = event.target.closest("[data-video-id]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    heading.textContent = link.dataset.videoTitle;
    sourceLink.href = link.href;

    const frame = document.createElement("iframe");
    frame.title = link.dataset.videoTitle;
    frame.src = `https://drive.google.com/file/d/${encodeURIComponent(link.dataset.videoId)}/preview`;
    frame.allowFullscreen = true;
    player.replaceChildren(frame);
    videoDialog.showModal();
  });

  videoDialog.addEventListener("close", () => player.replaceChildren());
}
