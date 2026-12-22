export const contact = {
  email: "hello@qodeio.com",
  phoneDisplay: "+233 20 738 8532",
  phoneHref: "tel:+233207388532",
  address: "129 Dr Nanka Bruce Rd, Accra, Ghana",
};

export const consultHref = `mailto:${contact.email}?subject=${encodeURIComponent("Free consultation")}`;

export const founded = 2016;
// Set at build time; the static export is rebuilt on every deploy.
export const currentYear = new Date().getFullYear();

export const getinUrl = "https://getin.qodeio.com";
