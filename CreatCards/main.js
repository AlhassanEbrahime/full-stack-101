//create elements
let card = document.createElement('div');
let title = document.createElement('h1');
let img = document.createElement('img');

//assign values
let content = document.createTextNode("my fawry");
title.appendChild(content);

img.src = 'https://www.fawry.com/wp-content/uploads/2022/08/myfawry_c-2-e1727011499863.png';

//adding elements
card.appendChild(title);
card.appendChild(img);

//style 
title.style.textAlign = 'center';
title.style.color = '#006C99';
title.style.fontSize = '20px';
title.style.margin = '10px 0';

card.style.padding = '15px';
card.style.width = "220px";
card.style.background = '#FFFFFF';
card.style.border = "1px solid #e0e0e0";   // light gray border
card.style.borderLeft = "10px solid #FFD600";
card.style.borderRadius = "12px";
card.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
card.style.transition = "transform 0.2s ease, box-shadow 0.2s ease";
card.style.margin = "20px auto";  // center align

img.style.width = "100%";
img.style.borderRadius = "8px";


//append to document
document.body.appendChild(card);
