"use strict";

const BUSINESS_WHATSAPP_NUMBER = "917070224616";
const DEFAULT_WHATSAPP_MESSAGE = "Hi, I'm a web client.";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const enquiryForm = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  }
});

function getEnquiryMessage(formData) {
  return [
    DEFAULT_WHATSAPP_MESSAGE,
    "",
    `Name: ${formData.get("name").trim()}`,
    `Business / brand: ${formData.get("business").trim() || "Not provided"}`,
    `My WhatsApp: ${formData.get("customerWhatsApp").trim()}`,
    `Website type: ${formData.get("websiteType")}`,
    "",
    "Requirements:",
    formData.get("requirements").trim()
  ].join("\n");
}

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  if (!enquiryForm.reportValidity()) return;

  const message = getEnquiryMessage(new FormData(enquiryForm));
  const url = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  formStatus.textContent = "WhatsApp should open in a new tab. Review and send your enquiry there; if it doesn't open, use a WhatsApp link on this page.";
});
