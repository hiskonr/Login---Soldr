const nameBox = document.getElementById("nameBox");
const fullName = document.getElementById("fullName");

nameBox.addEventListener("click", () => {
  fullName.classList.toggle("show");

  if (fullName.classList.contains("show")) {
    // يضيف التلج لما الاسم يظهر
    for (let i = 0; i < 8; i++) {
      let snowflake = document.createElement("span");
      snowflake.classList.add("snowflake");
      snowflake.innerHTML = "❄";
      snowflake.style.left = `${Math.random() * 100}%`; // عشوائي
      fullName.appendChild(snowflake);

      // يشيل التلج بعد 3 ثواني
      setTimeout(() => {
        snowflake.remove();
      }, 3000);
    }
  }
});

