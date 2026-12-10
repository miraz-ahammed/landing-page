const asText = (value) => (typeof value === "string" ? value : "");

export function validateContact(values) {
  const name = asText(values?.name).trim();
  const email = asText(values?.email).trim();
  const phone = asText(values?.phone).replace(/[\s-]/g, "");
  const message = asText(values?.message).trim();
  const errors = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter your full name.";
  }
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 150) {
    errors.email = "Enter a valid email, like name@example.com.";
  }
  if (!/^(\+?88)?01[3-9]\d{8}$/.test(phone)) {
    errors.phone = "Enter a valid Bangladeshi number, like 01712345678.";
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = "Write between 10 and 2000 characters.";
  }
  return errors;
}