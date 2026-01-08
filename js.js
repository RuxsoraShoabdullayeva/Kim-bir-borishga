let distance = document.getElementById('distance');

let walk = document.querySelector('.walk');
let bike = document.querySelector('.bike');
let car = document.querySelector('.car');
let plane = document.querySelector('.plane');

let piyodaTez = 3.6;
let bikeTez = 20.1;
let carTez = 70;
let planeTez = 800;

function findTime() {
   let masofa = (distance.value);

 let vaqt1 = masofa / piyodaTez;
 let vaqt2 = masofa / bikeTez;
 let vaqt3 = masofa / carTez;
 let vaqt4 = masofa / planeTez;

 let soat1 = Math.floor(vaqt1);
 let minTopish1 = (vaqt1 - soat1) * 60;
 let min1 = Math.floor(minTopish1);
 let soniya1 = Math.floor((minTopish1 - min1) * 60);

 let soat2 = Math.floor(vaqt2);
 let minTopish2 = (vaqt2 - soat2) * 60;
 let min2 = Math.floor(minTopish2);
 let soniya2 = Math.floor((minTopish2 - min2) * 60);

 let soat3 = Math.floor(vaqt3);
 let minTopish3 = (vaqt3 - soat3) * 60;
 let min3 = Math.floor(minTopish3);
 let soniya3 = Math.floor((minTopish3 - min3) * 60);

 let soat4 = Math.floor(vaqt4);
 let minTopish4 = (vaqt4 - soat4) * 60;
 let min4 = Math.floor(minTopish4);
 let soniya4 = Math.floor((minTopish4 - min4) * 60);

 walk.textContent  = `${soat1} soat ${min1} daqiqa ${soniya1} soniya`;
 bike.textContent  = `${soat2} soat ${min2} daqiqa ${soniya2} soniya`;
 car.textContent   = `${soat3} soat ${min3} daqiqa ${soniya3} soniya`;
 plane.textContent = `${soat4} soat ${min4} daqiqa ${soniya4} soniya`;
}
