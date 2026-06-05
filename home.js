const latestGames = [

    {
    title:"BLACK MYTH: WUKONG",
    genre:"Action",
    platform:"PC",
    price:"Rp 699.000",
    image:"assets/games/wukong.jpg"
    },
    
    {
    title:"STARFIELD",
    genre:"RPG",
    platform:"PC",
    price:"Rp 589.000",
    image:"assets/games/starfield.jpg"
    },
    
    {
    title:"PARALIVES",
    genre:"Simulation",
    platform:"PC",
    price:"Rp 270.000",
    image:"assets/games/paralives.jpg"
    },
    
    {
    title:"SUBNAUTICA 2",
    genre:"Adventure",
    platform:"PC",
    price:"Rp 351.000",
    image:"assets/games/subnautica2.jpg"
    }
    
    ];
    
    const bestSellers = [
    
    {
    title:"ELDEN RING",
    genre:"RPG",
    platform:"PC",
    price:"Rp 599.000",
    image:"assets/games/elden-ring.jpg"
    },
    
    {
    title:"CYBERPUNK 2077",
    genre:"RPG",
    platform:"PC",
    price:"Rp 489.000",
    image:"assets/games/game6.jpg"
    },
        
    {
    title:"GTA V",
    genre:"Action",
    platform:"PC",
    price:"Rp 209.000",
    image:"assets/games/game7.jpg"
    },
        
    {
    title:"RED DEAD REDEMPTION II",
    genre:"Action",
    platform:"PC",
    price:"Rp 389.000",
    image:"assets/games/game8.jpg"
    }
    
    ];
    
    const dlcs = [
    
    {
    title:"SHADOW OF THE ERDTREE",
    genre:"RPG",
    platform:"PC",
    price:"Rp 299.000",
    image:"assets/games/dlc1.jpg"
    },
            
    {
    title:"PHANTOM LIBERTY",
    genre:"RPG",
    platform:"PC",
    price:"Rp 249.000",
    image:"assets/games/dlc2.jpg"
    },
            
    {
    title:"BLOOD AND WINE",
    genre:"RPG",
    platform:"PC",
    price:"Rp 199.000",
    image:"assets/games/dlc3.jpg"
    },
            
    {
    title:"SUNBREAK",
    genre:"Action",
    platform:"PC",
    price:"Rp 229.000",
    image:"assets/games/dlc4.jpg"
    }
    
    ];
    
    function renderCards(data, containerId){
    
        const container =
        document.getElementById(containerId);
    
        data.forEach(game => {
    
            container.innerHTML += `

<div class="home-card">

    <img src="${game.image}" alt="${game.title}">

    <div class="home-card-content">

        <h3>${game.title}</h3>

        <p class="genre">
            ${game.genre}
        </p>

        <span class="platform">
            ${game.platform}
        </span>

        <div class="card-bottom">

            <div class="price">
                ${game.price}
            </div>

            <button class="wishlist">
                ♥
            </button>

        </div>

        <a
        href="purchase.html?game=${encodeURIComponent(game.title)}"
        class="buy-btn">

            Buy Now

        </a>

    </div>

</div>

`;
        });
    }
    
    renderCards(
    latestGames,
    "latestContainer"
    );
    
    renderCards(
    bestSellers,
    "bestSellerContainer"
    );
    
    renderCards(
    dlcs,
    "dlcContainer"
    );
    
    /* HERO SLIDER */
    
    const featuredGames = [
    
    {
    title:"ELDEN RING",
    price:"Rp 599.000"
    },
    
    {
    title:"CYBERPUNK 2077",
    price:"Rp 489.000"
    },
    
    {
    title:"BLACK MYTH: WUKONG",
    price:"Rp 699.000"
    },
    
    {
    title:"STARFIELD",
    price:"Rp 589.000"
    }
    
    ];
    
    let index = 0;
    
    setInterval(()=>{
    
        index++;
    
        if(index >= featuredGames.length){
    
            index = 0;
        }
    
        document.getElementById(
            "featuredTitle"
        ).innerText =
        featuredGames[index].title;
    
        document.getElementById(
            "featuredPrice"
        ).innerText =
        featuredGames[index].price;
    
    },4000);

    document.addEventListener("click", function(e){

        if(
            e.target.classList.contains(
                "wishlist"
            )
        ){
    
            e.target.classList.toggle(
                "liked"
            );
    
        }
    
    });