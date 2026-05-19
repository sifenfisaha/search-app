const input = document.querySelector("#q");
const results = document.querySelector("#out");

let timer = null;
let lastReqId = 0;

input.addEventListener("input", () => {
  const text = input.value.trim();

  if (timer) clearTimeout(timer);

  timer = setTimeout(async () => {
    const myId = ++lastReqId;

    //console log the lastReqId and the myId to see if they match
    console.log("lastReqId:", lastReqId, "myId:", myId);

    if (text === "") {
      results.innerHTML = "";
      return;
    }

    try {
      const data = await fetch(
        `http://localhost:8000/api/search?q=${encodeURIComponent(text)}`,
      ).then((res) => res.json());

      if (myId !== lastReqId) return;

      results.innerHTML = data.map((d) => `<li>${d.title}</li>`).join("");
    } catch (error) {
      console.error(error);
      if (myId !== lastReqId) return;
      results.innerHTML = `<li>error</li>`;
    }
  }, 500);
});
