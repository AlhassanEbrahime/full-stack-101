// let head = document.getElementById('head');

// console.log(head);


// head.style.background = '#444';
// head.style.color = '#fa0';
// head.style.padding = '10px';
// head.style.borderLeft = '4px solid #fa0';

// document.body.innerHTML = `

//     <h1>hello1</h1>
//     <h2>hello2</h2>
//     <h3>hello3</h3>
// `



let container = document.createElement('div');
let head = document.createElement('h1');
let img = document.createElement('img');



let content = document.createTextNode("Welcom to fawry");

head.appendChild(content);
img.src = 'https://www.fawry.com/wp-content/uploads/2022/08/myfawry_c-2-e1727011499863.png';


img.style.width = '100px'

container.appendChild(head);
container.appendChild(img);

document.body.appendChild(container);

container.style.textAlign = 'center'
console.log(container)


