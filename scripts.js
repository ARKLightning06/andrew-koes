// Code for andrew-koes personal website

class SpecialHeader {
    // class to handle the special header part of index.html

    constructor(fonts, special, text, delay) {
        //constructor 
        this.fonts = fonts;
        this.special = special;
        this.text = text;
        this.delay = delay;
    }
    
    // sleep function
    sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    // loading fonts function
    async init() {
            await Promise.all(
                this.fonts.map((font) => document.fonts.load(`6em "${font}"`))
            );
        }

    async specialTyping() {
        // Function to do the special typing effect
        let i = 0;
        let fontIndex = 0;
        let typing = true;
        while (true) {
            if (i == -1) {
                typing = true;
                i++;
                fontIndex = (fontIndex + 1) % this.fonts.length;
                this.special.style.fontFamily = this.fonts[fontIndex];
                await this.sleep(this.delay * 4);
            }
            else if (i == this.text.length) {
                typing = false;
                i--;
                await this.sleep(this.delay * 4);
            }
            else if (typing) {
                this.special.textContent += this.text[i];
                i++
                await this.sleep(this.delay);
            }
            else {
                this.special.textContent = this.special.textContent.slice(0, i);
                i--;
                await this.sleep(this.delay);
            }
        }
    }

    

}





// Main Block

if (document.body.classList.contains("andrew-body")) {
    const specialDiv = document.querySelector("#header-special");
    const text = "Andrew :)";
    const delay = 100;
    const fonts = ["UnifrakturCook", "Just Me Again Down Here", "Kablammo", "Cinzel", "Mystery Quest", "Pixelify Sans", "Rubik Glitch", "Skranji", "Special Elite"];
    const special = new SpecialHeader(fonts, specialDiv, text, delay);
    special.specialTyping();
    special.init();
}
