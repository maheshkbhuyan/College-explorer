let url = "http://universities.hipolabs.com/search?name=";
let country = "india";
let inp = document.querySelector("input");
let list=document.querySelector("ul");

let btn = document.querySelector("button");
btn.addEventListener("click", async () => {


      let state = inp.value;
      await getCollege(state);
      inp.value="";
      

});

async function getCollege(state) {
      list.innerHTML="";
      let res = await fetch(url + country);
      let data = await res.json();
      for (let clg of data) {
            if (clg["state-province"] === state) {
                  let li=document.createElement("li");
                  li.innerText=clg.name;
                  list.appendChild(li);
            }
      }
}