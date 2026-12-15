import { useEffect } from "react";
import gsap from 'gsap'

import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

//import { Outrageousitems, Regularitems } from "./ScriptMain.JS";

/* Liste d'items chere en array  - alexey*/

const Outrageousitems = [
    
{
 name: "The Comedian",
    image: "src/ImagesTPweb/TheComedian.jpg",
    description: "Une oeuvre d'art de Maurizio Cattelan, intitulée 'Comedian', qui a été vendue à Sotheby's a New-York, en 2024. L'oeuvre consiste en une banane réelle fixée au mur avec du ruban adhésif.",
    price: "6200000 USD$",
    PriceValue: 6200000,
},

{
 name: "Sandwich à l'effigie de la Vierge Marie",
    image: "src/ImagesTPweb/VirginMarySandwich.webp",
    description: "Un sandwich à moitié mangé datant de 1994, vendu à un collectionneur privé en 2024. Le sandwich semblait posséder une image de la Vierge Marie sur le pain, ce qui a suscité l'intérêt des collectionneurs d'art et des amateurs de curiosités.",
    price: "28000 USD$",
    PriceValue: 28000,
},

{
 name: "fantome dans un pot",
    image: "src/ImagesTPweb/GhostInJar.jpg",
    description: "Un de deux pots trouvés dans un cimetière et vendu en 2024 sur Ebay. Après avoir cassé le premier, le vendeur affirmait vivre des visites paranormales et de la malchance.",
    price: "55000 USD$",
    PriceValue: 55000,
},

{
 name: "chaussures de Kanye West",
    image: "src/ImagesTPweb/KanyeShoes.jpg",
    description: "Un prototype de chaussures conçues par Kanye West en collaboration avec Nike et Tiffany Beers. Kanye les a porté lors d'une performance aux grammy awards en 2008, et elles on étées vendue pour 1.8 millions de dollars en 2021 suite à une enchère.",
    price: "1800000 USD$",
    PriceValue: 1800000,
},


{
 name: "Vie complète d'Ian Usher",
    image: "src/ImagesTPweb/IanUsher.jpg",
    description: "Un homme nomme Ian Usher a vendu sa vie complète sur Ebay. l'achat comprenait sa maison, sa voiture, sa moto, ses vêtements, ses meubles et même une introduction à ses amis et son travail.",
    price: "384000 USD$",
    PriceValue: 384000
},
 
{
 name: "VHS du film 'Nukie'",
    image: "src/ImagesTPweb/Nukie.webp",
    description: " une copie scellé d'une cassette VHS du film sci-fi 'Nukie'. Pendant une décénnie, des fans envoyais ces cassettes à Red Letter Media jusqu'a ce qu'ils ailent amassés plus de 100 copies. Sa valeur a été artificiellement gonflée par la destruction en masse de ces cassettes par les créateurs.",
    price: "86000 USD$",
    PriceValue: 86000
},
 

{
 name: "Cubes de glace de luxe",
    image: "src/ImagesTPweb/LuxuryIce.jpg",
    description: "Des cubes de glace confectionné à la main par la compagnie californienne Gläce Luxury Ice. Ces cubes sont fabriqué à partir d'eau minérale pure, pour ralentir la fonte.",
    price: "325 USD$",
    PriceValue: 325,
},

{
 name: "Fraises japonaises Bijin-Hime",
    image: "src/ImagesTPweb/Bijin-Hime-strawberry-Okuda-jpg.webp",
    description: "Une espèce de fraise japonaise surnommé Bijin-Hime, ou Belle Princesse. Elles peuvent atteindre la taille d'une pomme et sont cultivées avec beaucoup de rigueur, notamment dans des serres fermés avec un processus de sélection précis.",
    price: "4000 USD$",
    PriceValue: 4000,
},

{
 name: "Horloge Mulliner Tourbillon pour Bentley Bentayga",
    image: "src/ImagesTPweb/BentleyClock.jpg",
    description: "Une option offerte uniquement pour le Bentley Bentayga de première génération qui consiste en une horloge Mulliner Tourbillon imbriqué dans la console centrale. Celle-ci contient de l'or 18 quarat et se retourne sur elle-même à chaque 15 minute via un moteur pour garder sa précision.",
    price: "220 000 USD$",
    PriceValue: 220000,
},

{
 name: "Sculpture immatérielle 'Io Sono' de Salvatore Garau",
    image: "src/ImagesTPweb/IoSonoSculpture.webp",
    description: "Une Sculpture immatérielle et invisible intitulée 'Io Sono', ou 'Je Suis'. Présenté par l'artiste italien Salvatore Garau, cette est accompagnée d'un certificat d'authenticité. L'artiste affirme que la sculpture est composée d'air et d'énergie, et qu'elle occupe un espace réel dans le monde physique.",
    price: "18300 USD$",
    PriceValue: 18300,
},

{
 name: "Céréale en forme d'Illinois",
    image: "src/ImagesTPweb/IllnoisCornFlake.webp",
    description: "Un flocon de céréale en forme d'Illinois. Il a été trouvé par deux soeurs de Chesapeake, en Virginie. Il a été vendu pour 1350$ sur Ebay, mais a du être vendu sous forme de coupon de permission; Ebay interdit la vente de nourriture sur sa plateforme.",
    price: "1350 USD$",
    PriceValue: 1350,
},

{
 name: "Pantalons de Kurt Cobain",
    image: "src/ImagesTPweb/CobainJeans.jpg",
    description: "Une paire de jeans portées par Kurt Cobain lors d'un concert en 1993. Ils sont tachés, troués et décolorés, mais on tout de même ammassé une valeur de 412 750$ dans une enchère. Cela leur a donné un record mondial de prix pour un vêtement, enregistré dans le livre Guinness des records.",
    price: "412750 USD$",
    PriceValue: 412750,
    
},

{
 name: "sachet de céréales Apollo 11 de Kellogs",
    image: "src/ImagesTPweb/KellogsSpaceCereal.jpg",
    description: "Un sachet de céréales envoyé dans l'espace en guise de nourriture aux astronautes. La pluparts des sachets ont été jetés après le retour sur terre, mais un sachet a été conservé et vendu aux musées ou aux enchères. Certains possèdent des signatures.",
    price: "5000$",
    PriceValue: 5000,
},

{
 name: "Croquette de poulet en forme de personnage d'Among Us",
    image: "src/ImagesTPweb/AmongusChickenNugget.webp",
    description: "Une croquette de poulet en forme de personnage du jeu vidéo 'Among Us'. La croquette était originaire d'un 'BTS Mean' McDonald's et mise en vente en 2021. ",
    price: "99 997 USD$",
    PriceValue: 99997,
},

{
 name: "Stationnement privé sur le mont Mount Nicholson à Hong Kong",
    image: "src/ImagesTPweb/HongKongParking.webp",
    description: "Un espace de stationnement privé et précieux, situé sur le mont Mount Nicholson à Hong Kong, un quartier résidentiel de luxe suprême.",
    price: "1.3 million USD$",
    PriceValue: 1300000,
},


];

/* Liste d'items reguliers en array - alexey */
const Regularitems = [
    

{
 name: "Aspirateur Dyson V15 Detect",
    image: "src/ImagesTPweb/DysonV15.jpg",
    description: "Un aspirateur sans fil haut de gamme de la marque Dyson, doté de la technologie de détection de poussière et d'une puissance d'aspiration exceptionnelle.",
    price: " 1599 USD$",
    PriceValue: 1599,
},



{
 name: "Macbook Pro 14 pouces",
    image: "src/ImagesTPweb/MacBookPro.png",
    description: "Un ordinateur portable haut de gamme d'Apple, équipé d'un processeur puissant, d'un écran Retina et d'une autonomie prolongée.",
    price: " 1599 USD$",
    PriceValue: 1599,
},


{
 name: "Refrigérateur LG",
    image: "src/ImagesTPweb/LGFridge.png",
    description: "Un réfrigérateur haut de gamme de la marque LG, connu pour sa qualité et son efficacité énergétique.",
    price: " 2200 USD$",
    PriceValue: 2200,
},


{
 name: " Tondeuse John Deere S100",
    image: "src/ImagesTPweb/JohnDeere.png",
    description: "Un tracteur tondeuse de la marque John Deere, conçu pour les grandes surfaces.",
    price: "2600 USD$",
    PriceValue: 2600,
},


{
 name: "Système de climatisation",
    image: "src/ImagesTPweb/ClimatiseurComplet.webp",
    description: "L'installation complète d'un système de climatisation central pour une maison.",
    price: " 10500 USD$",
    PriceValue: 10500,
},


{
 name: "Rénovation de salle de bain",
    image: "src/ImagesTPweb/Bathroomremodel.webp",
    description: "Rénovation complète d'une salle de bain, incluant la plomberie, les carreaux, les appareils sanitaires et l'éclairage.",
    price: "12000 USD$",
    PriceValue: 12000,
},


{
 name: " Honda Civic 2026",
    image: "src/ImagesTPweb/Civic.webp",
    description: " le prix de départ pour la voiture iconique de Honda, connue pour sa fiabilité et son efficacité énergétique. Le modèle 2026 offre des améliorations en matière de technologie et de sécurité.",
    price: " 24 250 USD$",
    PriceValue: 24250,
},


{
 name: "Piscine Creusé",
    image: "src/ImagesTPweb/IngroudPool.webp",
    description: "Installation moyenne d'une piscine creusée, incluant l'excavation, la plomberie, le revêtement et les finitions.",
    price: " 45000 USD$",
    PriceValue: 45000,
},


{
 name: "Ford F-150 Lariat",
    image: "src/ImagesTPweb/2023-ford-f-150-lariat.jpg",
    description: "Le camion le plus vendu en Amérique du nord, construit par ford depuis 1948.",
    price: " 55000 USD$",
    PriceValue: 55000,
},


{
 name: "Un programme collégial de 4 ans",
    image: "src/ImagesTPweb/USCollege.jpg",
    description: "Un programme collégial aux états-unis, incluant les frais de scolarité, le logement et les dépenses personnelles.",
    price: "46000 USD$",
    PriceValue: 46000,
},


{
 name: "Mini excavateur Caterpillar",
    image: "src/ImagesTPweb/CaterPillarMini.jpg",
    description: "Un mini excavateur  306 CR de la marque Caterpillar, idéal pour les petits projets de construction et d'aménagement paysager.",
    price: " 98762,04 USD$",
    PriceValue: 98762.04,
},


{
 name: "Camion Kenworth",
    image: "src/ImagesTPweb/KenworthSemi.png",
    description: " un camion semi-remorque de 2026 de la marque Kenworth, conçu pour le transport longue distance",
    price: "180 000 USD$",
    PriceValue: 180000,
},


{
  name: "Bus scolaire",
    image: "src/ImagesTPweb/SchoolBus.jpg",
    description: "Un autobus IC Bus avec une capacité de 72 passagers et des  options de contrôle de stabilité électronique, utilisé pour le transport scolaire aux États-Unis.",
    price: " 130 000 USD$",
    PriceValue: 130000,
},


{
 name: "Maison Unifamilliale",
    image: "src/ImagesTPweb/FamilyHome.webp",
    description: "Le prix moyen d'une maison unifamiliale aux États-Unis,",
    price: "420 000 USD$",
    PriceValue: 420000,
},


{
 name: "FireTruck",
    image: "src/ImagesTPweb/FireTruck.jpg",
    description: "La platforme Rosenbauer Commander 2026 ne possède pas de prix spécifique parce qu'il est construit sur mesure pour chaque département de pompiers. Le prix moyen d'un camion de pompier moderne aux États-Unis est d'environ sélève à 1000 000 USD$.",
    price: " 1000 000 USD$",
    PriceValue: 1000000,
},

];


export default function App() {

// - Alexey - 
useEffect(() => {
  //variable pour se rappeler des items sur l'écran. Sinon, le splice ne saura pas quel item a été affiché - Alexey
   let currentRegularItem = null ;
   let currentOutrageousItem = null ;
   let Score = 0;
   const TextePoint = document.querySelector(".Points");
   const TexteResultat = document.querySelector(".resultat");


  function handleClick() {
    //refresh la page pour réinitialiser les items. - Alexey
    if (Regularitems.length === 0 || Outrageousitems.length === 0) {
      window.location.reload(); // refresh
      return;
    }


    
    let randomIndexRegular = Math.floor(Math.random() * Regularitems.length);
    let randomIndexOutrageous = Math.floor(Math.random() * Outrageousitems.length);


    //changement de differents elements HTML par JS - alexey
    const imageGauche = document.querySelector(".image1 img");
    const ImageDroite = document.querySelector(".image2 img");
    const PrixGauche = document.querySelector(".price1");
    const PrixDroite = document.querySelector(".price2");
    const DescriptionRegular =  document.querySelector(".DescriptionItemRegular")
    const DescriptionOutrageous = document.querySelector(".DescriptionOutrageousItem")
    const titleOutrageous = document.querySelector(".NameOutrageous")


    //changer les images dans le html - Alexey
    imageGauche.src = Regularitems[randomIndexRegular].image;
    ImageDroite.src = Outrageousitems[randomIndexOutrageous].image;
    //changer les prix dans le html - Alexey
    PrixGauche.textContent = Regularitems[randomIndexRegular].price;
    PrixDroite.textContent = "???";
    //ajouter la description aux items de gauche.
    DescriptionRegular.textContent = Regularitems[randomIndexRegular].description;
    //cacher le popup de description.
    DescriptionOutrageous.style.display = "none";
    titleOutrageous.textContent = Outrageousitems[randomIndexOutrageous].name;



    currentRegularItem = Regularitems[randomIndexRegular];
    currentOutrageousItem = Outrageousitems[randomIndexOutrageous];


    // Supprimer l'élément sélectionné pour éviter les doublons - Alexey
    Regularitems.splice(randomIndexRegular, 1);
    Outrageousitems.splice(randomIndexOutrageous, 1);

    //clear texte du resultat de la partie 
    TexteResultat.textContent ="" 

  }

  // Appeler la fonction handleClick pour afficher les premiers items au chargement de la page - Alexey
  handleClick();

  const HigherButton = document.querySelector(".BoutonHigher");
  const LowerButton = document.querySelector(".BoutonLower");



  
  //fonction pour gérer le clic sur le bouton "Plus Haut!" - Alexey
  function CheckHigher() {
    if (currentOutrageousItem.PriceValue > currentRegularItem.PriceValue) {
      //alert("You won!");        
      TexteResultat.textContent ="Gagné! Bravo :)"                                                 // condition de victoire
      Score++;
      TextePoint.textContent = "Points: " + Score;
      useGSAP(() => {
        gsap.from(".DescriptionOutrageousItem", {
          y: -10,
          opacity: 0,
          duration: 1
     });
  });
    }
    else {
      //alert("You lost!");       
       TexteResultat.textContent =" tu as Perdu..."                                                        //condition perte
    }
    document.querySelector(".price2").textContent = currentOutrageousItem.price; // devoiler prix du outrageous.
    document.querySelector(".DescriptionOutrageousItem").textContent = currentOutrageousItem.description;
    document.querySelector(".DescriptionOutrageousItem").style.display = "block"; //montrer le bloc de description
    setTimeout(handleClick, 10000); // refresh pour des nouveau items.
  }

    //fonction pour gérer le clic sur le bouton "Plus bas!" - Alexey
  function CheckLower() {
    if (currentOutrageousItem.PriceValue < currentRegularItem.PriceValue) {
      TexteResultat.textContent ="Gagné! Bravo :)"                                                 // condition de victoire
      Score++;
      TextePoint.textContent = "Points: " + Score;
      useGSAP(() => {
        gsap.from(".DescriptionOutrageousItem", {
          y: -10,
          opacity: 0,
          duration: 1
     });
  });
    }
    else {
      //alert("You lost!");       
       TexteResultat.textContent =" tu as Perdu..."                                                        //condition perte
    }
    document.querySelector(".price2").textContent = currentOutrageousItem.price; // devoiler prix du outrageous.


    document.querySelector(".DescriptionOutrageousItem").textContent = currentOutrageousItem.description; // montrer
    document.querySelector(".DescriptionOutrageousItem").style.display = "block"; //montrer le bloc de description

    setTimeout(handleClick, 10000); // refresh pour des nouveau items, avec un timeout pour laisser voir le prix.. - Alexey
  }


// ordre: "event a ecouter", fonction a executer  - Alexey
  HigherButton.addEventListener("click", CheckHigher);
  LowerButton.addEventListener("click", CheckLower);


  //enlever les listener pour eviter de la repetition - alexey
  return () => {
    HigherButton.removeEventListener("click", CheckHigher);
    LowerButton.removeEventListener("click", CheckLower);
  };
}, []);

//animation fade in du titre et les boutons- Danny
useGSAP(() => {
        gsap.from(".Header", {
          y: -50,
          opacity: 0,
          duration: 1
     });
  });

  useGSAP(() => {
        gsap.from("button", {
          y: -50,
          opacity: 0,
          duration: 3
     });
  });

  //Animation - Alexy

  // useGSAP(() => {
  //       gsap.from(".DescriptionOutrageousItem", {
  //         y: -10,
  //         opacity: 0,
  //         duration: 1
  //    });
  // });






//section ou le html du site va. (à modifier en composants react plus tard) -Alexey


  return (
    <>

  <div class = 'Header'>
    <h1>Higher or Lower ?</h1>
    <h2>Bienvue sur le jeu Higher or Lower !</h2>
    <p>Vous serez présentée avec une série de duos d'objets. Pour chaque duo, vous devrez deviner si le deuxième objet a une valeur supérieure ou inférieure au premier. Bonne chance! </p>
  </div>
  
  <div class = "GameContainer">

    <div class = "images">

          <div class = "image1">
            <img src="" alt="Image 1" />
            <p class="price1"></p>
            <p class= "DescriptionItemRegular"></p>
          </div>
          
          <div class = "image2">
            <img src="" alt="Image2" />
            <h3 class="NameOutrageous"></h3>
            <p class="price2">???</p>
            <p></p>
            {/* popup a chaque fin de jeu */}
            <p class= "DescriptionOutrageousItem"></p>
          </div>
         
    </div>
          <div class = "boutons">
            <button class="BoutonHigher">Plus Haut!</button>
            <button class="BoutonLower">Plus Bas!</button>

              <p class= "resultat"></p>
              <p class="Points" >Points: 0</p>

          </div>
    </div>





    </>
  )
}
