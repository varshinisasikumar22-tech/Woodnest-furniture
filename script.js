// WoodNest Furniture - Form Validation

const enquiryForm = document.querySelector("form");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }

    alert("Thank you! Your enquiry has been submitted successfully.");

    enquiryForm.reset();
  });
}
