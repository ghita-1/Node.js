function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function trimAll(str) {
  if (!str) return "";
  return str.replace(/\s+/g, "");
}

function reverseString(str) {
  if (!str) return "";
  return str.split("").reverse().join("");
}

module.exports = {
  capitalize,
  trimAll,
  reverseString
};
