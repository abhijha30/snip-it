function generateLink() {
  const longUrl = document.getElementById("longUrl").value;
  if (!longUrl) {
    alert("Please enter a valid URL");
    return;
  }

  const code = Math.random().toString(36).substring(2, 8);
  const shortUrl = `https://snip.it/${code}`;

  const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
    shortUrl
  )}`;

  document.getElementById("shortUrl").href = shortUrl;
  document.getElementById("shortUrl").innerText = shortUrl;

  const qrImage = document.getElementById("qrImage");
  qrImage.src = qrApi;

  const downloadQR = document.getElementById("downloadQR");
  downloadQR.href = qrApi;

  document.getElementById("output").classList.remove("hidden");
}
