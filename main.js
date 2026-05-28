function yechish() {
  // Qiymatlarni olish
  let aEleman = document.getElementById("a");
  let bEleman = document.getElementById("b");
  let cEleman = document.getElementById("c");

  // Konsolda tekshirish (Brauzerda F12 ni bosib "Console" bo'limida ko'ring)
  console.log(
    "Kiritilgan qiymatlar:",
    aEleman.value,
    bEleman.value,
    cEleman.value,
  );

  let a = parseFloat(aEleman.value);
  let b = parseFloat(bEleman.value);
  let c = parseFloat(cEleman.value);
  let natijaDiv = document.getElementById("natija");

  // Inputlar bo'sh bo'lsa tekshirish
  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    natijaDiv.innerHTML = "Iltimos, barcha maydonlarni to'ldiring!";
    return;
  }

  if (a === 0) {
    natijaDiv.innerHTML = "Xatolik: 'a' qiymati 0 bo'la olmaydi!";
    return;
  }

  let d = b * b - 4 * a * c;
  console.log("Diskriminant D =", d); // Diskriminantni konsolda ko'rish

  if (d > 0) {
    let x1 = (-b + Math.sqrt(d)) / (2 * a);
    let x2 = (-b - Math.sqrt(d)) / (2 * a);
    natijaDiv.innerHTML = `Ikki ildiz bor: x₁ = ${x1.toFixed(2)}, x₂ = ${x2.toFixed(2)}`;
  } else if (d === 0) {
    let x = -b / (2 * a);
    natijaDiv.innerHTML = `Bitta ildiz bor: x = ${x.toFixed(2)}`;
  } else {
    natijaDiv.innerHTML = `Haqiqiy ildizlar yoʻq (D = ${d})`; // D qiymatini ko'rsatadi
  }
}
