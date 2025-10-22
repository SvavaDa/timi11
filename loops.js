const output = document.getElementById("aefingar");

/// helper function

function addSection(title, subtitle) {
  const section = document.createElement("section");
  section.style.marginBottom = "30px";

  const h3 = document.createElement("h3");
  h3.textContent = title;
  section.appendChild(h3);

  if (subtitle) {
    const p = document.createElement("p");
    p.textContent = subtitle;
    p.style.marginTop = "4px";
    p.style.opacity = "0.8";
    section.appendChild(p);
  }

  output.appendChild(section);
  return section;
}

//For loop

{
  //s er stytting fyrir section sem er retunað frá addsection falli
  const s = addSection("Æfinga 1 : for loop", "Gerum 5 sinnum töflu");
  for (let i = 1; i <= 10; i++) {
    const p = document.createElement("p");
    p.textContent = `5*${i}=${5 * i}`;
    s.appendChild(p);
  }
}

/// For loop með continue

{
  const s = addSection(
    "Æfing 2: þetta er for loop með contunie",
    "prenta count downe og sleppa tölunni 5"
  );
  for (let i = 10; i >= 0; i--) {
    if (i === 5) {
      continue;
    }
    const p = document.createElement("p");
    p.textContent = `${i}`;
    s.appendChild(p);
  }
}

/// for loop með break
{
  const s = addSection(
    "Æfing 3 foor loop með break",
    "1- 10 en hættum þegar deilist með 6"
  );
  for (let i = 1; i <= 10; i++) {
    if (i % 6 === 0) {
      const p = document.createElement("p");
      p.textContent = `stoppum á tölu ${i},því hún er deilanleg með 6`;
      s.appendChild(p);
      break;
    }
    const p = document.createElement("p");
    p.textContent = i;
    s.appendChild(p);
  }
}

///while loop

{
  const s = addSection(
    "Æfing 4:while loop",
    "Breytum með gildi 1og tvöföldum hana þanagð til hún er orðinstærri"
  );
  let tala = 1;
  while (tala < 100) {
    const p = document.createElement("p");
    p.textContent = `tala = ${tala}`;
    s.appendChild(p);
    //tala =tala*2
    tala *= 2;
  }
}
///While loop vol.2.
{
  const s = addSection(
    "Æfing 5: while loop",
    "prenta allar oddatölur undir 20"
  );
  let oddatala = 1;

  while (oddatala < 20) {
    const p = document.createElement("p");
    p.textContent = `oddatala ${oddatala}`;
    s.appendChild(p);
    oddatala += 2;
  }
}
/// do while loop
{
  const s = addSection("Do.. ..while loop", "Dice game");

  let roll;

  do {
    roll = Math.floor(Math.random() * 6) + 1;

    const p = document.createElement("p");
    p.textContent = `rúuluðum: ${roll}`;
    s.appendChild(p);
  } while (roll != 6);
  const p = document.createElement("p");
  p.textContent = `yayy þú rúllaðir ${roll}`;
  s.appendChild(p);
}

///for of loop

{
  const litir = ["red", "green", "yellow"];
  const s = addSection("Æfing 7: for.. ..of loop", "Setja alla liti");

  for (let litur of litir) {
    const p = document.createElement("p");
    p.textContent = litur.toUpperCase();
    s.appendChild(p);
  }
}

///For.. ..in loop

{
  const s = addSection(
    "Æfing 8: for.. ..in loop",
    "prenta aðeins gildi sem er gulu"
  );
  const data = { a: 10, b: "Anna", c: true, d: 3 };

  for (const key in data) {
    if (typeof [key] === "number") {
      const p = document.createElement("p");
      p.textContent = `${key}:${data[key]}`;
      s.appendChild(p);
    }
  }
}
