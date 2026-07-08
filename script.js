/* ================================================= */
/* STARLIGHT OS V2 */
/* JAVASCRIPT PART 1 */
/* CORE ENGINE + BOOT SYSTEM + OWNER VERIFICATION */
/* ================================================= */



// =============================
// GLOBAL VARIABLES
// =============================


let currentScene = "";

let typingDelay = 45;





// =============================
// SCENE CHANGER
// =============================


function changeScene(sceneID) {


    const scenes = document.querySelectorAll(".scene");


    scenes.forEach(scene => {

        scene.classList.remove("active");

    });



    const target = document.getElementById(sceneID);


    if(target) {

        target.classList.add("active");

        currentScene = sceneID;

    }

}







// =============================
// TYPING EFFECT
// =============================


function typingEffect(id, text, speed = typingDelay) {


    const element = document.getElementById(id);


    if(!element) return;



    element.innerHTML = "";



    let index = 0;



    let timer = setInterval(() => {


        element.innerHTML += text.charAt(index);


        index++;



        if(index >= text.length) {


            clearInterval(timer);


        }



    }, speed);


}







// =============================
// BOOT SYSTEM
// =============================


function startBootSequence() {


    let progress = 0;


    const bar = document.getElementById("progressBar");

    const percent = document.getElementById("bootPercent");

    const line = document.getElementById("bootLine");



    const messages = [

        "Initializing Love Engine...",

        "Loading Memory Database...",

        "Searching Owner Identity...",

        "Preparing Beautiful Memories...",

        "STARLIGHT OS Ready ❤️"

    ];



    let messageNumber = 0;



    let bootTimer = setInterval(() => {



        progress++;



        if(bar) {

            bar.style.width = progress + "%";

        }



        if(percent) {

            percent.innerHTML = progress + "%";

        }



        if(progress % 20 === 0) {


            if(line) {

                line.innerHTML = messages[messageNumber];

            }



            messageNumber++;



            if(messageNumber >= messages.length) {

                messageNumber = messages.length - 1;

            }

        }






        if(progress >= 100) {



            clearInterval(bootTimer);



            setTimeout(() => {


                changeScene("verifyScreen");


                startOwnerVerification();



            },1500);



        }



    },40);


}







// =============================
// OWNER VERIFICATION
// =============================


function startOwnerVerification() {



    const verificationLines = [


        "Accessing Owner Database...",


        "Checking Memory Signature...",


        "Analyzing Special Connection...",


        "Emotional Identity Found...",


        "Owner Verified Successfully ❤️"


    ];



    let currentLine = 0;



    let verifyTimer = setInterval(() => {



        typingEffect(

            "verify" + (currentLine + 1),

            verificationLines[currentLine],

            35

        );



        currentLine++;



        if(currentLine >= verificationLines.length) {



            clearInterval(verifyTimer);



            setTimeout(() => {


                changeScene("scannerScreen");


                startFaceScanner();


            },2000);



        }



    },1200);



}







// =============================
// STARTUP
// =============================


window.addEventListener("load", () => {


    changeScene("bootScreen");


    startBootSequence();


});
/* ================================================= */
/* STARLIGHT OS V2 */
/* JAVASCRIPT PART 2 */
/* FACE SCANNER + AI ANALYSIS + WELCOME + DESKTOP */
/* ================================================= */





// =============================
// FACE SCANNER
// =============================


function startFaceScanner(){



    const status = document.getElementById("scannerStatus");



    const scanMessages = [


        "Initializing Facial Scanner...",


        "Scanning Owner Features...",


        "Matching Memory Profile...",


        "Owner Recognition Complete ❤️"


    ];



    let index = 0;



    let scannerTimer = setInterval(() => {



        if(status){

            status.innerHTML = scanMessages[index];

        }



        index++;



        if(index >= scanMessages.length){



            clearInterval(scannerTimer);



            setTimeout(() => {


                changeScene("analysisScreen");


                startAIAnalysis();



            },2000);



        }



    },1200);



}







// =============================
// AI ANALYSIS
// =============================

function typingEffectElement(element, text, speed = 45){

    element.innerHTML = "";

    let i = 0;


    let timer = setInterval(()=>{

        element.innerHTML += text.charAt(i);

        i++;


        if(i >= text.length){

            clearInterval(timer);

        }


    },speed);

}
function startAIAnalysis(){



    const analysisLines = [


        "Analyzing Smile Frequency...",


        "Checking Happiness Levels...",


        "Reviewing Beautiful Memories...",


        "Emotional Connection: 100%",


        "Welcome Preparation Complete ❤️"


    ];



    const box = document.getElementById("analysisBox");



    if(box){

        box.innerHTML = "";

    }



    let count = 0;



    let analysisTimer = setInterval(() => {



      if(box){

    let line = document.createElement("p");

    box.appendChild(line);


    typingEffectElement(
        line,
        analysisLines[count],
        45
    );

}



        count++;




        if(count >= analysisLines.length){



            clearInterval(analysisTimer);



            setTimeout(() => {


                changeScene("welcomeScreen");



            },2000);



        }



    },1200);



}







// =============================
// ENTER SYSTEM BUTTON
// =============================


document.addEventListener("click", function(event){



    if(event.target.id === "enterSystem"){



        changeScene("desktopScreen");


        startClock();


    }



});







// =============================
// DESKTOP CLOCK
// =============================


function startClock(){



    const clock = document.getElementById("clock");



    if(!clock) return;




    setInterval(() => {



        let now = new Date();



        let hours = now.getHours()
        .toString()
        .padStart(2,"0");



        let minutes = now.getMinutes()
        .toString()
        .padStart(2,"0");



        clock.innerHTML =

        hours + ":" + minutes;



    },1000);



}







// =============================
// DESKTOP ICON SYSTEM
// =============================


document.addEventListener("click", function(event){



    // OUR STORY

    if(event.target.closest("#storyIcon")){


        changeScene("journeyScreen");


    }




    // MEMORIES

    if(event.target.closest("#memoryIcon")){


        changeScene("galleryScreen");

        startGallery();


    }




    // LETTER

    if(event.target.closest("#letterIcon")){


        changeScene("letterScreen");

        startLetter();


    }




    // BIRTHDAY

    if(event.target.closest("#birthdayIcon")){


        changeScene("cakeScreen");


    }




    // SECRET FILE

    if(event.target.closest("#secretIcon")){


        alert("Secret File Locked 🔒");


    }



});
/* ================================================= */
/* STARLIGHT OS V2 */
/* JAVASCRIPT PART 3 */
/* MEMORY JOURNEY + STORIES */
/* ================================================= */





// =============================
// JOURNEY SCREEN CLICK
// =============================


document.addEventListener("click", function(event){



    if(currentScene === "journeyScreen"){



        changeScene("memoryLoadingScreen");


        startMemoryLoading();



    }



});







// =============================
// MEMORY LOADING
// =============================


function startMemoryLoading(){



    let progress = 0;



    const bar = document.getElementById("memoryProgress");

    const status = document.getElementById("memoryStatus");



    let loadingTimer = setInterval(() => {



        progress += 5;



        if(bar){

            bar.style.width = progress + "%";

        }




        if(status){


            status.innerHTML =

            "Loading Memory #" +

            String(progress / 5).padStart(4,"0") +

            "...";

        }





        if(progress >= 100){



            clearInterval(loadingTimer);



            setTimeout(() => {


                changeScene("firstMeetScreen");


                startFirstMeet();



            },1500);



        }



    },200);



}







// =============================
// FIRST MEET
// =============================


function startFirstMeet(){



    let text =

    "Some moments are ordinary... until they become the most beautiful memories of our life. ❤️";



    typingEffect(

        "firstMeetText",

        text,

        50

    );



}







// =============================
// FIRST MEET CONTINUE
// =============================


document.addEventListener("click", function(){



    if(currentScene === "firstMeetScreen"){



        changeScene("ourStoryScreen");


        startOurStory();



    }



});







// =============================
// OUR STORY
// =============================


function startOurStory(){



    let story =


    "A small beginning slowly became a collection of countless smiles, conversations and unforgettable moments. ✨";



    typingEffect(

        "ourStoryText",

        story,

        45

    );



}







// =============================
// OUR STORY CONTINUE
// =============================


document.addEventListener("click", function(){



    if(currentScene === "ourStoryScreen"){



        changeScene("cuteMomentsScreen");


        startCuteMoments();



    }



});







// =============================
// CUTE MOMENTS
// =============================


function startCuteMoments(){



    typingEffect(

        "cuteMoment1",

        "The little silly moments that always brought a smile. 🌸",

        40

    );



    setTimeout(() => {


        typingEffect(

            "cuteMoment2",

            "The small memories that became special forever. 💛",

            40

        );


    },2000);




    setTimeout(() => {


        typingEffect(

            "cuteMoment3",

            "The moments we will always keep close. ❤️",

            40

        );


    },4000);



}







// =============================
// CUTE MOMENTS CONTINUE
// =============================


document.addEventListener("click", function(){



    if(currentScene === "cuteMomentsScreen"){



        changeScene("memoryTransitionScreen");


        startEmotionLoading();



    }



});







// =============================
// EMOTION DATABASE LOADING
// =============================


function startEmotionLoading(){



    let progress = 0;



    const bar = document.getElementById("emotionProgress");

    const status = document.getElementById("emotionStatus");



    let timer = setInterval(() => {



        progress += 10;



        if(bar){

            bar.style.width = progress + "%";

        }




        if(status){

            status.innerHTML =

            "Synchronizing Emotion Data "

            + progress +

            "%";

        }




        if(progress >= 100){



            clearInterval(timer);



            setTimeout(() => {


                changeScene("emotionalStoryScreen");


                startEmotionalStory();



            },1500);



        }



    },300);



}







// =============================
// EMOTIONAL STORY
// =============================


function startEmotionalStory(){



    let emotionalText =


    "Behind every smile there is a memory, behind every memory there is a story... and this story will always remain special. ❤️";



    typingEffect(

        "emotionalStoryText",

        emotionalText,

        50

    );



}
/* ================================================= */
/* STARLIGHT OS V2 */
/* JAVASCRIPT PART 4 */
/* TIMELINE + LETTER + MEMORY GALLERY */
/* ================================================= */





// =============================
// EMOTIONAL STORY CONTINUE
// =============================


document.addEventListener("click", function(){



    if(currentScene === "emotionalStoryScreen"){



        changeScene("timelineScreen");


        startTimeline();



    }



});







// =============================
// TIMELINE
// =============================


function startTimeline(){



    typingEffect(

        "timeline1",

        "The first chapter where everything started. ❤️",

        45

    );



    setTimeout(() => {


        typingEffect(

            "timeline2",

            "Beautiful days filled with unforgettable smiles. 🌸",

            45

        );


    },2000);




    setTimeout(() => {


        typingEffect(

            "timeline3",

            "Countless little moments that became precious. ✨",

            45

        );


    },4000);




    setTimeout(() => {


        typingEffect(

            "timeline4",

            "Today we celebrate another beautiful memory. 💖",

            45

        );


    },6000);



}







// =============================
// TIMELINE CONTINUE
// =============================


document.addEventListener("click", function(){



    if(currentScene === "timelineScreen"){



        changeScene("letterScreen");


        startLetter();



    }



});







// =============================
// SECRET LETTER
// =============================


function startLetter(){



    let letter =

`Dear Owner ❤️

Every memory created together is something special.

From the smallest moments to the biggest smiles,
everything has a place inside my heart.

Today is your special day,
and I just want you to know...

You are one of the most beautiful memories
STARLIGHT OS has ever stored.

Happy Birthday ❤️`;



    typingEffect(

        "letterContent",

        letter,

        45

    );



}







// =============================
// LETTER CONTINUE
// =============================


document.addEventListener("click", function(){



    if(currentScene === "letterScreen"){



        changeScene("galleryScreen");


        startGallery();



    }



});







// =============================
// MEMORY GALLERY
// =============================


let galleryPosition = 0;
let galleryOpenedTime = 0;



const galleryData = [


    {

       image:"https://picsum.photos/400",

        title:"Memory One ❤️",

        caption:"A beautiful moment stored forever."

    },


    {

        image:"images/photo2.jpg",

        title:"Memory Two ✨",

        caption:"Another precious chapter."

    },


    {

        image:"images/photo3.jpg",

        title:"Memory Three 🌸",

        caption:"A smile worth remembering."

    },


    {

        image:"images/photo4.jpg",

        title:"Memory Four 💛",

        caption:"A moment close to the heart."

    },


    {

        image:"images/photo5.jpg",

        title:"Memory Five ⭐",

        caption:"A memory that will never fade."

    }


];







function startGallery(){


    galleryPosition = 0;
      galleryOpenedTime = Date.now();


    showGalleryImage();


}







function showGalleryImage(){



    let image = document.getElementById("galleryImage");

    let title = document.getElementById("galleryTitle");

    let caption = document.getElementById("galleryCaption");

    let index = document.getElementById("galleryIndex");



    let memory = galleryData[galleryPosition];
    console.log("Current Memory:", galleryPosition, memory.image);



    if(image){

        image.src = memory.image;

    }



    if(title){

        title.innerHTML = memory.title;

    }



    if(caption){

        caption.innerHTML = memory.caption;

    }



    if(index){

        index.innerHTML = galleryPosition + 1;

    }



}







// =============================
// GALLERY CLICK CHANGE
// =============================


let galleryClickLock = false;


document.addEventListener("click", function(){


    if(currentScene === "galleryScreen" && !galleryClickLock){


        galleryClickLock = true;


        setTimeout(()=>{

            galleryClickLock = false;

        },1500);



        galleryPosition++;



        if(galleryPosition >= galleryData.length){


            completeGallery();


            return;


        }



        showGalleryImage();


    }


});







// =============================
// GALLERY COMPLETE
// =============================


function completeGallery(){



    changeScene("archiveScreen");


    startArchive();



}







// =============================
// MEMORY ARCHIVE
// =============================


function startArchive(){



    let progress = 0;



    let bar = document.getElementById("archiveProgress");

    let status = document.getElementById("archiveStatus");



    let timer = setInterval(() => {



        progress += 10;



        if(bar){

            bar.style.width = progress + "%";

        }



        if(status){

            status.innerHTML =

            "Saving Beautiful Moments... "

            + progress +

            "%";

        }





        if(progress >= 100){



            clearInterval(timer);



            setTimeout(() => {


                changeScene("cakeScreen");



            },1500);



        }



    },300);



}
/* ================================================= */
/* STARLIGHT OS V2 */
/* JAVASCRIPT PART 5 */
/* MUSIC + CAKE + FIREWORKS */
/* ================================================= */





// =============================
// BACKGROUND MUSIC SYSTEM
// =============================


const backgroundMusic = document.getElementById("bgMusic");



function startMusic(){



    if(backgroundMusic){



        backgroundMusic.volume = 0.4;



        backgroundMusic.play()

        .catch(() => {


            console.log("Music waiting for interaction");


        });



    }



}







// Start music after user interaction

document.addEventListener("click", function(){



    startMusic();



}, {once:true});







// =============================
// CAKE INTERACTION
// =============================


document.addEventListener("click", function(event){



    if(event.target.id === "cake"){



        cakeCelebration();



    }



});







function cakeCelebration(){



    let cake = document.getElementById("cake");



    if(cake){



        cake.innerHTML = "🎂✨";


        cake.style.transform = "scale(1.3)";



    }




    setTimeout(() => {



        changeScene("fireworkScreen");


        startFireworks();



    },2500);



}







// =============================
// FIREWORKS ENGINE
// =============================

let fireworks = [];

let fireworksRunning = false;

let fireworksInterval = null;



const canvas = document.getElementById("fireworksCanvas");

const ctx = canvas ? canvas.getContext("2d") : null;







function resizeCanvas(){



    if(canvas){


        canvas.width = window.innerWidth;

        canvas.height = window.innerHeight;


    }



}



window.addEventListener(

"resize",

resizeCanvas

);






resizeCanvas();







function createFirework(){



    if(!canvas) return;



    let x = Math.random() * canvas.width;

    let y = Math.random() * canvas.height * 0.5;



    for(let i = 0; i < 40; i++){



        fireworks.push({


            x:x,


            y:y,


            dx:(Math.random()-0.5)*8,


            dy:(Math.random()-0.5)*8,


            life:100



        });



    }



}







function animateFireworks(){



    if(!ctx) return;



    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );



    fireworks.forEach((particle,index)=>{



        particle.x += particle.dx;

        particle.y += particle.dy;



        particle.life--;



        ctx.beginPath();



        ctx.arc(

            particle.x,

            particle.y,

            3,

            0,

            Math.PI*2

        );



        ctx.fillStyle = "#ffd700";


        ctx.fill();




        if(particle.life <= 0){



            fireworks.splice(index,1);



        }



    });



    requestAnimationFrame(animateFireworks);



}







function startFireworks(){


    if(fireworksRunning) return;


    fireworksRunning = true;


    createFirework();



    fireworksInterval = setInterval(()=>{


        createFirework();


    },700);



    animateFireworks();



    setTimeout(()=>{


        changeScene("shutdownScreen");


        startShutdown();



    },8000);



}
/* ================================================= */
/* STARLIGHT OS V2 */
/* JAVASCRIPT PART 6 */
/* SHUTDOWN + FINAL SURPRISE ENDING */
/* ================================================= */





// =============================
// SHUTDOWN SEQUENCE
// =============================


function startShutdown(){



    const shutdownLines = [


        "Saving Beautiful Memories...",


        "Closing Emotional Database...",


        "Preserving Every Smile...",


        "Disconnecting Love Engine...",


        "Preparing Final Surprise...",


        "STARLIGHT OS Session Completed ❤️"


    ];



    let index = 0;



    let timer = setInterval(() => {



        typingEffect(

            "shutdown" + (index + 1),

            shutdownLines[index],

            45

        );



        index++;




        if(index >= shutdownLines.length){



            clearInterval(timer);



            setTimeout(() => {


                changeScene("blackScreen");


                startEnding();



            },2500);



        }



    },1200);



}







// =============================
// FINAL ENDING
// =============================


function startEnding(){



    setTimeout(() => {



        changeScene("endingScreen");



        showFinalMessage();



    },3000);



}







function showFinalMessage(){



    typingEffect(

        "endingTitle",

        "Every journey ends...",

        90

    );



    setTimeout(() => {



        typingEffect(

            "endingMessage",

            "But I want ours to have new chapters.",

            80

        );



    },3000);





    setTimeout(() => {



        typingEffect(

            "birthdayWish",

            "Happy Birthday My Dearest Owner ❤️",

            70

        );



    },6500);






    setTimeout(() => {



        typingEffect(

            "signature",

            "Created with ❤️ by\nPradhyumna Gullapalli\n\nShubha Ratri",

            70

        );
        setTimeout(()=>{


    changeScene("goodbyeScreen");


},14000);



    },9500);



}
