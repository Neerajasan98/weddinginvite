import { $, coupleTitle } from "./utils.js?v=8";

export function bindShare(wedding) {
  const shareButton = $("share");
  const whatsappButton = $("share-whatsapp");
  const text = wedding.shareText || `You're invited to ${coupleTitle(wedding)}'s wedding`;

  const shareUrl = () => {
    const url = new URL(location.href);
    url.searchParams.delete("to");
    url.searchParams.delete("lang");
    return url.toString();
  };

  whatsappButton.href = `https://wa.me/?text=${encodeURIComponent(`${text}\n${shareUrl()}`)}`;

  shareButton.addEventListener("click", async () => {
    const data = { title: document.title, text, url: shareUrl() };
    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch (_) {
        /* Guest cancelled the share sheet. */
      }
      return;
    }

    await navigator.clipboard.writeText(shareUrl());
    shareButton.textContent = "Link copied ✓";
  });
}
