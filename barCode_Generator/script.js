const form = document.getElementById('form');
const qrImage = document.getElementById('qrImage');
const qrContainer = document.getElementById('qrContainer');


const renderQr = (url) => {
  if (!url) return;
  qrImage.src = url;
  qrContainer.style.display = "block";
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const text = formData.get("qrText"); 
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`;
  renderQr(qrUrl);
});


