const newCss = {
  "chai-bg": "background-color: red;",
  "chai-text-white": "color: white;",
  "chai-p-10": "padding: 10px;",
  "chai-g1": "gap:1px;",
};

function createChaiCss(styles) {
  const styleTag = document.createElement("style");
  let cssOutput = "";

  for (const className in styles) {
    cssOutput += `.${className} { ${styles[className]} }\n`;
  }

  styleTag.textContent = cssOutput;
  document.head.appendChild(styleTag);
}

createChaiCss(newCss);