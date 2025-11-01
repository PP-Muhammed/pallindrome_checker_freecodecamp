document.getElementById("check-btn").addEventListener("click", () => {
  const textInput = document.getElementById("text-input");
  const result = document.getElementById("result");
  const inputValue = textInput.value.trim();

  if (inputValue === "") {
    alert("Please input a value");
    return;
  }

  // Remove non-alphanumeric characters and convert to lowercase
  const cleaned = inputValue.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  const reversed = cleaned.split("").reverse().join("");

  if (cleaned === reversed) {
    result.textContent = `${inputValue} is a palindrome.`;
  } else {
    result.textContent = `${inputValue} is not a palindrome.`;
  }
});
