
const synthesis = window.speechSynthesis;

const textInput = document.querySelector('textarea');
const voiceSelect = document.querySelectorAll('select')[0];
const voiceNameSelect = document.querySelectorAll('select')[1];
const speedOptions = document.querySelectorAll('input[name="Speed"]');
const speakButton = document.querySelector('button');


let voices = [];
let currentUtterance = null;


function populateVoiceList() {
    voices = synthesis.getVoices();
    
    voiceSelect.innerHTML = '';
    voiceNameSelect.innerHTML = '';
    

    const defaultOption = document.createElement('option');
    defaultOption.textContent = 'Loading voices...';
    voiceSelect.appendChild(defaultOption);
    
    if (voices.length === 0) {
        const noVoicesOption = document.createElement('option');
        noVoicesOption.textContent = 'No voices available';
        voiceSelect.appendChild(noVoicesOption);
        return;
    }
    

    voiceSelect.innerHTML = '';
    voiceNameSelect.innerHTML = '';
    

    const simplifiedVoices = [
        { name: "David", lang: "en-US" },
        { name: "Zira", lang: "en-US" }
    ];
    

    const langOption = document.createElement('option');
    langOption.value = "en-US";
    langOption.textContent = "en-US";
    voiceSelect.appendChild(langOption);
    

    simplifiedVoices.forEach(voice => {
        const option = document.createElement('option');
        option.value = voice.name;
        option.textContent = voice.name;
        voiceNameSelect.appendChild(option);
    });
}


function getSelectedSpeed() {
    for (const option of speedOptions) {
        if (option.checked) {
            return parseFloat(option.value.replace('x', ''));
        }
    }
    return 1;
}


function getSelectedVoice() {
    const selectedVoiceName = voiceNameSelect.value;
    

    return voices.find(voice => {

        return voice.name.toLowerCase().includes(selectedVoiceName.toLowerCase());
    }) || voices[0]; 
}


function convertTextToSpeech(text, voice, speed) {

    if (synthesis.speaking) {
        synthesis.cancel();
    }
    
    if (text.trim() === '') {
  
        text = "Welcome to Speechbot. Please enter text in the text area to convert it to speech.";
    }
    

    currentUtterance = new SpeechSynthesisUtterance(text);
    
    
    if (voice) {
        currentUtterance.voice = voice;
    }
    
    currentUtterance.rate = speed;
    currentUtterance.pitch = 1;
    currentUtterance.volume = 1;
    
  
    synthesis.speak(currentUtterance);
    
  
    currentUtterance.onstart = function() {
        speakButton.textContent = 'Stop';
        speakButton.style.background = 'linear-gradient(90deg, #A62626, #A92663)';
    };
    
    currentUtterance.onend = function() {
        speakButton.textContent = 'Text to Speech';
        speakButton.style.background = 'linear-gradient(90deg, #6326A2, #263FA9)';
    };
    
    currentUtterance.onerror = function(event) {
        console.error('Speech synthesis error:', event.error);
        speakButton.textContent = 'Text to Speech';
        speakButton.style.background = 'linear-gradient(90deg, #6326A2, #263FA9)';
        alert('An error occurred with speech synthesis. Please try again.');
    };
}

document.addEventListener('DOMContentLoaded', () => {
  
    populateVoiceList();
    
    
    if (synthesis.onvoiceschanged !== undefined) {
        synthesis.onvoiceschanged = populateVoiceList;
    }
    
   
    speakButton.addEventListener('click', () => {
        if (synthesis.speaking && !synthesis.paused) {
           
            synthesis.cancel();
            speakButton.textContent = 'Text to Speech';
            speakButton.style.background = 'linear-gradient(90deg, #6326A2, #263FA9)';
        } else {
         
            const text = textInput.value;
            const voice = getSelectedVoice();
            const speed = getSelectedSpeed();
            
            
            convertTextToSpeech(text, voice, speed);
        }
    });
    
   
   
});

setTimeout(populateVoiceList, 1000);