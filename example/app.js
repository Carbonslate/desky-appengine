let name = "Developer";
let progress = 0;

desky.get("nameInput").on("change", (value) => {
  name = value;
});

desky.get("helloButton").on("click", () => {
  progress = Math.min(progress + 20, 100);

  desky.get("output").setText(`Hello, ${name}!`);

  desky.get("progress").setValue(progress);
});
