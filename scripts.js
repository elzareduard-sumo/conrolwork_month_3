const accordionItems = document.querySelectorAll(".accordion-item");
accordionItems.forEach((item) => {
  const header = item.querySelector(".accordion-header");
  header.addEventListener("click", () => {
    const isOpen = item.classList.contains("active");
    accordionItems.forEach((otherItem) => {
      closeItem(otherItem);
    });
    if (!isOpen) {
      openItem(item);
    }
  });
});
function openItem(item) {
  item.classList.add("active");
  const body = item.querySelector(".accordion-body ");
  const icon = item.querySelector(".icon");
  body.style.maxHeight = body.scrollHeight + "px";
  icon.textContent = "-";
}
function closeItem(item) {
  item.classList.remove("active");
  const body = item.querySelector(".accordion-body");
  const icon = item.querySelector(".icon");
  body.style.maxHeight = "0px";
  icon.textContent = "+";
}
