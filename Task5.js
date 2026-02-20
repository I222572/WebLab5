function cleanUsername(name) {
    name = name.trim();
    name = name.toLowerCase();
    name = name.replace(/\s+/g, '_');
    return name;
}

function validateUsername(name) {
    if (name.length < 5 || name.length > 20) return false;
    if (!/[a-z]/.test(name.charAt(0))) return false;
    if (!/^[a-z0-9_]+$/.test(name)) return false;
    return true;
}

let messyUsername = " AHMAD_kHan123 ";
let cleaned = cleanUsername(messyUsername);
console.log("Cleaned Username:", cleaned);
console.log("Is Valid Username?", validateUsername(cleaned));