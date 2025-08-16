const form = document.getElementById("applyForm");
const WEBHOOK_URL = "https://discord.com/api/webhooks/1406270346503655444/N0lWxjusPXR0yhZog-yUbjouA-TNibJfTiousTBDnei1WpDJ9LG79S2zn1P6ZoXR6Hy8";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  let fields = [];

  formData.forEach((value, key) => {
    fields.push({
      name: key.toUpperCase(),
      value: value,
      inline: false
    });
  });

  const payload = {
    username: "Empire Bot",
    embeds: [
      {
        title: "Nouvelle Candidature",
        color: 15158332,
        fields: fields,
        footer: {
          text: "Empire - Recrutement"
        }
      }
    ]
  };

  await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  alert("✅ Ta candidature a été envoyée avec succès !");
  form.reset();
});
<link rel="apple-touch-icon" href="empirelogo.png">