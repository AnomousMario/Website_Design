const navLinks = document.querySelectorAll('nav a');
const contentSection = document.getElementById('content');

const page = {
    home:`<div class="home-img">
        <img src="ProfilePic.png" alt="Profile Image">
        </div>
        <div class="home-content other-text">
        <h1>Hello I go by <span class="mario-text">AnomousMario</span> online or just <span class="mario-text">Mari0</span>.</h1>
        <h3>Big Mario Enthusiast</h3>
        <p>I mainly goof around with code; particularly HTML and CSS. I do not know what else to say, but if you read through all of this I hope you have a good day.</p>
        </div>`,
    project:`
    <div class="project-inner-project">    
        <div class="project-img"><a href="menu.html" target="_blank"><img src="MarioWeb.png"></a></div> 
        <div class="project-content other-text">
        <h1>The Mario Website</h1>
        <h3>Filled with Mario Enthusiasm</h3>
        <p>This website is dedicated to making a fun website for the Mario fanatics to enjoy Mario content at its fullest.*</p>
        <p style="font-size:10px; text-align:center">*Not guarenteed.</p>
        </div>
    </div><br>
    <div class="project-inner-project">
        <div class="project-img"><a href="bioalt.html" target="_blank"><img src="MarioPlaceholder.png"></a></div> 
        <div class="project-content other-text">
        <h1>Clover's RPG Biography</h1>
        <h3>Prototype Mania</h3>
        <p>This website is in EXTREMELY early phase so nothing is final. Shoutout to WitheredDetective for helping out.</p>
        </div>
    </div>`,
    contact:`<div class="contact-img"></div> 
    <div class="contact-content other-text">
    <h1>Another Placeholder Heading</h1>
    <h3>Another Placeholder Third Heading</h3>
    <p>Another Placeholder Text</p>
    </div>`
};
function loadPage(pageId){
    contentSection.innerHTML = page[pageId] || page.home;
    contentSection.className = pageId;
    navLinks.forEach(link =>{
        link.classList.remove('active');
        if(link.id === pageId){
        link.classList.add('active');
        }
    });
}
navLinks.forEach(link =>{
    link.addEventListener('click',(event)=>{
        event.preventDefault();
        const pageId = link.id;
        loadPage(pageId);
    });
});
loadPage('home');