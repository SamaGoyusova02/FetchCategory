let categorycontainer = document.getElementById('categorycontainer')
let cardcontainer = document.getElementById('cardcontainer')
let cardsdata = []
fetch('https://69bfc34f72ca04f3bcb92a0d.mockapi.io/category')
.then(res => res.json())
.then(data => {
    data.map(category =>{
     categorycontainer.innerHTML += `<li onclick="filterpro('${category.name}')" class="text-[#deb956] border border-[#deb956] px-3 py-2 shadow-[0_0_8px_#f7d720] rounded-[10px]  hover:bg-[#deb956] hover:text-black duration-500 ease-in-out ">${category.name}</li>
`
    })
})
fetch('https://69bfc34f72ca04f3bcb92a0d.mockapi.io/products')
.then(response => response.json())
.then(responsedata => {
    cardsdata = responsedata
    rendercardsdata(cardsdata)
})

function rendercardsdata(cardsdata){
    cardcontainer.innerHTML = cardsdata.map(s => `
            <div class="border border-[#deb956] w-full max-w-[250px] h-[380px]  rounded-[30px] overflow-hidden  shadow-[0_0_7px_#deb956] hover:scale-[1.05] duration-500 ease-in-out">
                    <img class=" w-full max-w-[250px] h-[180px] bg-white" src="${s.image}" alt=""/>
                    <ul class="text-[#deb956] pl-3 pt-4 text-[.9em]">
                        <li>Name : ${s.name}</li>
                        <li>Category : ${s.category}</li>
                        <li>Price : ${s.price} AZN</li>
                        <li>About : ${s.about}</li>
                    </ul>
                    <div class="flex justify-end mr-3 mt-3 "><button class="w-[120px] bg-[#deb956] py-2 rounded-[20px]">Show more ...</button></div>
                </div>
        `).join('')
}

function filterpro(name){
console.log(name);
    const filterres = (name === "hamisi") ? cardsdata : cardsdata.filter( f => f.category === name)
    rendercardsdata(filterres)

}