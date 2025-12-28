import { supabase } from "./supabase.js";

const saveBtn = document.getElementById("saveCard");
const msg = document.getElementById("adminMsg");

saveBtn.addEventListener("click", async () => {
  const cardId = document.getElementById("cardId").value;
  const price = document.getElementById("price").value;
  const stock = document.getElementById("stock").value;
  const condition = document.getElementById("condition").value;

  const { error } = await supabase
    .from("cards_inventory")
    .insert({
      card_api_id: cardId,
      price,
      stock,
      condition,
      language: currentLanguage || "en"
    });

  if (error) {
    msg.textContent = "Error Al Guardar";
  } else {
    msg.textContent = "Carta Guardada Correctamente";
  }
});
